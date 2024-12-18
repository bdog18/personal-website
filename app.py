from flask import Flask, render_template
import pandas as pd
import plotly.express as px

app = Flask(__name__)

@app.route("/")
def index():
    # Example dynamic content with a Plotly chart
    data = pd.DataFrame({
        "Category": ["A", "B", "C"],
        "Values": [10, 20, 30]
    })
    fig = px.bar(data, x="Category", y="Values", title="Sample Chart")
    graph_html = fig.to_html(full_html=False)
    return f"<h1>Welcome to My Dynamic Website</h1>{graph_html}"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

