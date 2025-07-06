var path = 'test';

function getTestMessage(http) {
  return http.get(path);
}

export default {
  getTestMessage: getTestMessage,
};
