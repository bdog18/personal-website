from flask import Blueprint, Response, jsonify

from app.services.test_service import get_test_message

test_bp = Blueprint("test", __name__)


@test_bp.route("/test", methods=["GET"])
def test() -> Response:
    return jsonify(get_test_message())
