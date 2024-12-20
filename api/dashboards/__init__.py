# dash_app/__init__.py

import dash
import dash_bootstrap_components as dbc
import plotly.express as px
import pandas as pd
from dash.dependencies import Input, Output
from dash import dcc, html

def create_dash_app(server):
    # Initialize the Dash app within the Flask app context
    dash_app = dash.Dash(
        __name__,
        server=server,  # Pass the Flask app instance to Dash
        routes_pathname_prefix='/dash/',  # Path prefix for Dash app
        external_stylesheets=[dbc.themes.BOOTSTRAP]  # Use Bootstrap for styling
    )

    # Sample data for visualization
    df = pd.DataFrame({
        "Category": ["A", "B", "C"],
        "Values": [10, 20, 30]
    })
    
    # Example Plotly figure
    fig = px.bar(df, x="Category", y="Values", title="Sample Visualization")

    # Layout for the Dash app (interactivity and visualizations)
    dash_app.layout = html.Div([
        html.H1("Interactive Data Science Portfolio"),
        dbc.Row(dbc.Col(dcc.Graph(figure=fig))),
        html.Div("Explore more visualizations and interact with your data here."),
    ])

    # Example of interactivity - you can add Dash callbacks here if needed
    @dash_app.callback(
        Output('example-output', 'children'),
        [Input('example-input', 'value')]
    )
    def update_output(value):
        return f'You have entered: {value}'

    return dash_app
