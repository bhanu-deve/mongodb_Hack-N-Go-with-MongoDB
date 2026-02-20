def analyze_schema(schema):
    # Very small stub for schema analysis
    if not schema:
        return { 'error': 'no schema provided' }
    # Pretend to compute collection counts and field suggestions
    return {
        'collections': list(schema.keys()) if isinstance(schema, dict) else [],
        'suggestions': [],
        'summary': 'stub analysis'
    }
