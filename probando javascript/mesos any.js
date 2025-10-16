let mesos_any = propmt("Número del 1 al 12");
let mesosprime = parseInt(mesos_any);

switch (mesosprime) {
    case 1:
        console.log("Gener");
        break;
    case 2:
        console.log("Febrer");
        break;
    case 3:
        console.log("Març");
        break;
    case 4:
        console.log("Abril");
        break;
    case 5:
        console.log("Maig");
        break;
    case 6:
        console.log("Juny");
        break;
    case 7:
        console.log("Juliol");
        break;
    case 8:
        console.log("Agost");
        break;
    case 9:
        console.log("Setembre");
        break;
    case 10:
        console.log("Octubre");
        break;
    case 11:
        console.log("Novembre");
        break;
    case 12:
        console.log("Desembre");
        break;
    default:
        console.log("Número invàlid");
        break;
}