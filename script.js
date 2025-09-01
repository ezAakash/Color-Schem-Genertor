// start of the script.
function hexToRGBA(hex, alpha) {
    hex = hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}


const form = document.querySelector("form");
form.addEventListener(
    'submit', (e)=>{
        e.preventDefault();
        let formData = new FormData(form);
        
        const color = formData.get("color").replace("#", "");
        const mode = formData.get("scheme").toLowerCase();
        const count = 5;
        
        url = `https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}&count=${count}`

        fetch(url)
            .then(response => response.json())
            .then(data => {
                const colors = data.colors;
                
                const boxes = document.querySelectorAll(".color");
                colors.forEach((color, index) => {
                if (index === Math.floor(Math.random() * 6)){
                    document.body.style.background = hexToRGBA(color.hex.value, 0.6);
                }
                boxes[index].style.backgroundColor = color.hex.value;
                });

                
                const text = document.querySelectorAll(".color-text")
                colors.forEach((color, index) => {
                    console.log(color);
                text[index].textContent = color.hex.value;
                });
                
            })
    
    }
)