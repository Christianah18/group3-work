
// function changeText() {
//     let input = document.getElementById("text")
//     let text = input.value;
//     text = text.toUpperCase();
//     text = text.replace(/{0-9}/g, "");
//     input.value = text;

    
//     let wordcount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
//     let charcount = text.length

//     document.getElementById("words").innerHTML = wordCount;
//     document.getElementById("chars").innerHTML = charCount;

// };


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





