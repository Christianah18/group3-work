function changeText() {
    let input = document.getElementById("text");
    let text =input.value;


    text = text.replace(/\d/g, "");

    text = text.toUpperCase();

    input.value = text;


    let words = text.trim().split(/\s+/).filter(w => w.length > 0);

    document.getElementById("words").innerHTML = words.length;

    document.getElementById("char").innerHTML = text.replace(/\d/g, "").length;

}





