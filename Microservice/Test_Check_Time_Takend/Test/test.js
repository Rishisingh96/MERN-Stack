const url = `htt//localhost:3000`;
const duration = 50;

const instance = autocammon ({
    url, 
    dataseae 
}, (
    error, result) =>{
        if(err) {
            console.error(`Error:`, err)
        }else {
            console.log.log(`Result:`, result);
        }
    }
);

autocammond.track ( instance)