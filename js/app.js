const calendar = document.getElementById('calendar');

const btnSolicitar =
document.getElementById('btnSolicitar');

const modal =
document.getElementById('modal');

const closeBtn =
document.querySelector('.close');

let selectedDate = null;

const solicitudes = {

    "2026-12-02":2,
    "2026-12-04":5,
    "2026-12-10":1

};

function generarCalendario() {

    calendar.innerHTML = "";

    const hoy = new Date();

    let fecha = new Date(hoy);

    let laborables = 0;

    /*
       Conversión:
       JS:
       domingo=0
       lunes=1
       ...
       sábado=6

       Nosotros:
       lunes=0
       martes=1
       ...
       domingo=6
    */

    let primerDia = hoy.getDay();

    if(primerDia === 0){
        primerDia = 6;
    }else{
        primerDia = primerDia - 1;
    }

    for(let i=0;i<primerDia;i++){

        const vacio =
            document.createElement("div");

        vacio.classList.add("empty");

        calendar.appendChild(vacio);
    }

    while(laborables < 30){

        const fechaISO =
            fecha.toISOString().split("T")[0];

        const diaSemana =
            fecha.getDay();

        const div =
            document.createElement("div");

        div.classList.add("day");

        div.textContent =
            fecha.getDate();

        if(
            diaSemana === 0 ||
            diaSemana === 6
        ){

            div.classList.add("disabled");

        }else{

            laborables++;

            const totalSolicitudes =
                solicitudes[fechaISO] || 0;

            if(totalSolicitudes > 0){
                div.classList.add("yellow");
            }

            if(totalSolicitudes >= 4){
                div.classList.remove("yellow");
                div.classList.add("red");
            }

            div.addEventListener("click",()=>{

                document
                    .querySelectorAll(".day")
                    .forEach(d =>
                        d.classList.remove("selected")
                    );

                if(selectedDate === fechaISO){

                    selectedDate = null;

                    btnSolicitar.disabled = true;

                    return;
                }

                selectedDate = fechaISO;

                div.classList.add("selected");

                btnSolicitar.disabled = false;

            });
        }

        calendar.appendChild(div);

        fecha.setDate(
            fecha.getDate()+1
        );
    }
}
generarCalendario();

btnSolicitar.addEventListener('click',()=>{

    document
        .getElementById('fechaSeleccionada')
        .value = selectedDate;

    modal.classList.remove('hidden');

});

closeBtn.addEventListener('click',()=>{

    modal.classList.add('hidden');

});

document
.getElementById('formSolicitud')
.addEventListener('submit',async(e)=>{

    e.preventDefault();

    const solicitud = {

        crb1d_usuario:
            document.getElementById('usuario').value,

        crb1d_especialidad:
            document.getElementById('especialidad').value,

        crb1d_nrp:
            document.getElementById('nrp').value,

        crb1d_direccion:
            document.getElementById('direccion').value,

        crb1d_fecha:
            selectedDate,

        crb1d_estado:
            "Pendiente"

    };

    console.log(solicitud);

    alert(
        "Solicitud preparada para enviar"
    );

    /*
      AQUÍ SE LLAMARÁ A:
      - POWER AUTOMATE
      - DATAVERSE
      - PDF
      - CORREO
    */

});