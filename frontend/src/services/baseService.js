var path = 'api/'

function getTestFunc(http) {
    return http.get(path + 'hello')
}

export default {
    getTestFunc: getTestFunc,
};