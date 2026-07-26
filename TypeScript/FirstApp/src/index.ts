const getUsername = document.querySelector("#user") as HTMLInputElement;

const formSubmit = document.querySelector('.form') as HTMLFormElement;

const main_container = document.querySelector(".main-container") as HTMLElement;

interface UserData { 
    id:number;
    login:string;
    avatar_url: string;
    location: string;
    url:string;
}

async function myCustomeFetcher<T>(url:string,options?: RequestInit):Promise<T> {
    // fetch(url, i )
    const response = await fetch(url, options);
    if(!response.ok){
        throw new Error(
            `Network response wa not ok - status: ${response.status}`
        )   
    }
    const data = response.json();
    console.log(data)
    return data;
}

//default function call
function fetchUserData(url:string){
    myCustomeFetcher<UserData[]>(url, {})
}

fetchUserData('https://api.github.com/users');