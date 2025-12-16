

document.getElementById("boton").addEventListener("click", () => {
    let name = document.getElementById("name")
    console.log(name.value)
    let mail = document.getElementById('email');
    console.log(mail.value)
    let texto = document.getElementById('areaTexto');
    console.log(texto.value)
})

const form = document.getElementById("formulario");
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const texto = document.getElementById('areaTexto').value;

    if ( name.length < 6 ) {
        alert('Porfis ingresa tu nombre completo 🤗');
    return;
    }

    if (!emailIsValid(email)) {
        alert("Porfavor ingresa un email valido 📩");
    return;
    }

    if ( texto.length < 10 ) {
        alert('Recuerda escribir un mensaje 😊');
    return;
    }

    if (name.length > 6 && emailIsValid(email) && texto.length > 10 );
        alert('Gracias por tu mensaje, te respondere en cuanto pueda ❤')


function emailIsValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);}
})



    $('#tema').on("click", function(){      
        $('body').toggleClass("dark-mode");
        if ($("body").hasClass("dark-mode")) {
            localStorage.setItem("theme", "dark");
        }
        else {
            localStorage("theme", "light");
        }
    });


    $('#cambiarTexto').on("click", function(){      //Para apuntar al id hay que escribir #
        $('#mensaje').text('¡Muejejejeje 🕷!')
        .addClass("estilo-parrafo")
    })   
