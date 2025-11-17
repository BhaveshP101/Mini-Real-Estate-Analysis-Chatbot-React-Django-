from dotenv import load_dotenv
load_dotenv()     # loads .env file
import os
import pandas as pd
from django.conf import settings
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import UploadSerializer

# Gemini API import
from google.generativeai import GenerativeModel, configure

# Load Gemini API key
configure(api_key=os.environ.get("GEMINI_API_KEY"))

SAMPLE_PATH = settings.DATA_DIR / "sample.xlsx"


def gemini_summary(area, df):
    model = GenerativeModel("gemini-2.0-flash")

    prompt = f"""
    You are a real estate data analyst.

    Area: {area}
    Total Records: {len(df)}

    Columns present: {', '.join(df.columns)}

    Generate a short 3–4 sentence summary analyzing:
    - Price trend
    - Demand trend
    - Year range
    - Short recommendation
    """

    try:
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        return f"(Gemini Error — fallback summary) Could not generate AI summary. Error: {e}"


@api_view(["POST"])
def upload_file(request):
    serializer = UploadSerializer(data=request.data)
    if serializer.is_valid():
        f = serializer.validated_data["file"]
        df = pd.read_excel(f)
        df.to_excel(SAMPLE_PATH, index=False)
        return Response({"message": "File uploaded"}, status=201)
    return Response(serializer.errors, status=400)


@api_view(["GET"])
def analyze_query(request):
    query = request.GET.get("query", "")

    try:
        df = pd.read_excel(SAMPLE_PATH)
    except:
        return Response({"error": "sample.xlsx missing"}, status=500)

    df.columns = [c.lower().strip() for c in df.columns]

    # Area filtering
    area_cols = [c for c in df.columns if "area" in c or "locality" in c or "location" in c]

    if area_cols:
        df_filtered = df[df[area_cols[0]].str.contains(query, case=False, na=False)]
    else:
        df_filtered = df.copy()

    # Chart data
    chart = {}
    if "year" in df_filtered.columns and "price" in df_filtered.columns:
        chart["price"] = (
            df_filtered.groupby("year")["price"].mean().reset_index().rename(columns={"price": "value"}).to_dict("records")
        )
    if "year" in df_filtered.columns and "demand" in df_filtered.columns:
        chart["demand"] = (
            df_filtered.groupby("year")["demand"].mean().reset_index().rename(columns={"demand": "value"}).to_dict("records")
        )

    # Table
    table = df_filtered.fillna("").to_dict("records")

    # AI summary
    summary = gemini_summary(query, df_filtered)

    return Response({
        "summary": summary,
        "chart": chart,
        "table": table
    })
