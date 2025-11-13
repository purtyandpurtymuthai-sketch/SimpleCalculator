function add(){
    const num1=parseFloat(document.getElementById("number1").value);
    const num2=parseFloat(document.getElementById("number2").value);
    const result=num1+num2;
    const show_result=document.getElementById("showResult");
    show_result.innerHTML=result;
}
function subtract(){
    const num1=parseFloat(document.getElementById("number1").value);
    const num2=parseFloat(document.getElementById("number2").value);
    const result=num1-num2;
    const show_result=document.getElementById("showResult");
    show_result.innerHTML=result;
}
function multiply(){
    const num1=parseFloat(document.getElementById("number1").value);
    const num2=parseFloat(document.getElementById("number2").value);
    const result=num1*num2;
    const show_result=document.getElementById("showResult");
    show_result.innerHTML=result;
}
function division(){
    const num1=parseFloat(document.getElementById("number1").value);
    const num2=parseFloat(document.getElementById("number2").value);
    const result=num1/num2;
    const show_result=document.getElementById("showResult");
    show_result.innerHTML=result;
}