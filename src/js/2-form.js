const form = document.querySelector('.feedback-form')
const formState = {
    email: "",
    message: ""
}

form.addEventListener('input', handleInput)

function handleInput(e) {
    const name = e.target.name;
    const value = e.target.value.trim()  //ВАЛУЕ ЦЕ ТЕ, ЩО ВЫВ КОРИСТУВАЧ. ТОБТО ТУТ МИ ЗБЕРГІАЄМО В ЗМІННУ ТЕЮ ЩО ВІВ КОРИСТУВАЧ
    formState[name] = value;
    localStorage.setItem("feedback-form-state", JSON.stringify(formState))
}

const savedData = JSON.parse(localStorage.getItem("feedback-form-state"));
if (savedData !== null) {
    formState.email = savedData.email;
    formState.message = savedData.message;

    form.elements.email.value = formState.email;
    form.elements.message.value = formState.message;
}

form.addEventListener('submit', handleSubmit);

function handleSubmit(e) {
    e.preventDefault();

    if (formState.email === "" || formState.message === "") {
        return alert("Fill please all fields");
    }

    console.log({ ...formState });
    localStorage.removeItem("feedback-form-state");
    form.reset();
    formState.email = "";
    formState.message = "";
}