
const form = document.getElementById("myForm");

form.addEventListener("input", (event) =>{
    console.log("Изменено:", event.target.name, "=", event.target.value);
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const result = {};

    formData.forEach((value, key) => {
        result[key] = value;
    });

    console.log("Объект формы:", result);
});
    