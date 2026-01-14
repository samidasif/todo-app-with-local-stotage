function get_todos() {

}
    let todos = localStorage.getItem("todos")

    function create_todo(u) {

        //dont refresh page
    u.preventDefault();

    //get user input from html
    const userinput = document.querySelector("#userinput");

    //getting string wala array from local storage
    const string_wala_array_from_local_storage = localStorage.getItem("todos");

    //converting string wala rray o normal array
    let oldvalues = JSON.parse(string_wala_array_from_local_storage) || [];


    //adding new values at the start of old values array
    //keepng old values after new value
    let newvalues = [userinput.value, ...oldvalues];

    //converting new array to string
    let string_mai_converted_array = JSON.stringify(newvalues);

    //storing the string converted array in local storage
    localStorage.setItem("todos", string_mai_converted_array);

    console.log("todo added");  

    }