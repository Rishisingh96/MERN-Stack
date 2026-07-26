const getUsername = document.querySelector("#user");
const formSubmit = document.querySelector('.form');
const main_container = document.querySelector(".main-container");
async function myCustomeFetcher(url, options) {
    // fetch(url, i )
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`Network response wa not ok - status: ${response.status}`);
    }
    const data = response.json();
    console.log(data);
    return data;
}
//default function call
function fetchUserData(url) {
    myCustomeFetcher(url, {});
}
fetchUserData('https://api.github.com/users');
export {};
//# sourceMappingURL=index.js.map