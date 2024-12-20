from flask import Flask
import dash
from dash import html
import dash_bootstrap_components as dbc
from dash.dependencies import Input, Output
import plotly.express as px
import pandas as pd
from dashboards import create_dash_app


def create_app(config_name):
    # Initialize Flask app
    app = Flask(__name__)

    # Initialize the Dash app with the Flask app
    dash_app = create_dash_app(app)

    # Load configuration from config.py
    app.config.from_object(f'config.{config_name}')

    # Configure Flask routes (this will link your views to the routes)
    from .routes import configure_routes
    configure_routes(app)

    return app
