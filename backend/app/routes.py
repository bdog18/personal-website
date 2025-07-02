# app/routes.py

from flask import render_template, redirect, request, jsonify

def configure_routes(app):
    @app.route("/dash")
    def dash():
        # This redirects to the Dash app at its route
        return redirect("/dash/")
    
    @app.route('/api/hello', methods=['GET'])
    def hello():
        return jsonify({'message': 'Hello from the backend!'})