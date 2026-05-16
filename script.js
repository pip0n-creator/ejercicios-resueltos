function mostrarSolucion(id) {
    const sol= document.getElementById(id);
    //Alterna entre mostrar y ocultar
    if (sol.style.display === "none" || sol.style.display === "") {sol.style.display = "block";
        //Avisar a Mathjax que vuelva a renderizar la solución
        if (window.MathJax) {MathJax.typesetPromise([sol]);}
    }
    else {sol.style.display = "none";}
}