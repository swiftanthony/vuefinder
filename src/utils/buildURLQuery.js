const buildURLQuery = obj => Object.entries({
    ...obj,
    ...(window.curoParams?.access_token && {access_token: window.curoParams.access_token})
})
    .map(pair => pair.map(encodeURIComponent).join('='))
    .join('&');


export default buildURLQuery;
