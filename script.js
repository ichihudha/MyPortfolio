
//feedbak
document.getElementById("feedbackform").addEventListener("submit",function(event)
{ event.preventDefault();
    let name = document.getElementById("customername").value;
    let message = document.getElementById("customermessage").value;
    let feedback = document.createElement("div");
    feedback.className="feedbackcart";
    feedback.innerHTML='<h3></h3> <p></p>';

    feedback.querySelector("h3").textContent=name;
    feedback.querySelector("p").textContent=message;

    document.getElementById("feedbacklist").appendChild(feedback);
    document.getElementById("feedbackform").reset();
});




//contact form
document.getElementById("contactform").
addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you Your message form is completed.");

    this.reset();

});