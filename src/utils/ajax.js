import buildURLQuery from './buildURLQuery.js';

export const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

export default (url, {method = 'get', params = {}, json = true, signal = null}) => {
    const init = {method: method, headers: {
        ...(window.curoParams?.identity && {identity: window.curoParams.identity})
    }};
    init.signal = signal;

    if (method == 'get') {
        url += '?' + buildURLQuery(params);
    } else {

        if (csrf) {
            init.headers['X-CSRF-Token'] = csrf;
        }

        let formData = new FormData();

        for (const [key, value] of Object.entries(params)) {
            formData.append(key, value);
        }

        init.body = formData;
    }

    return fetch(url, init).then((response) => {
        if (response.ok) {
            return json ? response.json() : response.text();
        }
        return response.json().then(Promise.reject.bind(Promise));
    });
}
