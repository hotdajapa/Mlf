const cupom = 'CUPOM80';
const cupom_input = document.getElementById('cupom');
const resgatar = document.getElementById('resgatar');
const alert = document.getElementById('alert');
const verprodutos = document.getElementById('verprodutos');
const vpt = document.getElementById('vpt');
verprodutos.style.display='none';

resgatar.addEventListener('click', function(){
    if(cupom_input.value.length == 0){
        cupom_input.style.border='1px solid #ff0000'
        cupom_input.style.borderRadius='3px'
        alert.style.color='#ff0000';
        alert.textContent='Preencha abaixo.'
        setTimeout(() => {
            cupom_input.style.border=''
            cupom_input.style.borderRadius=''
            alert.style.color='';
            alert.textContent='';
        }, 1700);
    } else if (cupom_input.value == cupom){
        cupom_input.style.border='1px solid rgb(0,255,0)'
        cupom_input.style.borderRadius='3px'
        alert.style.color='#000';
        alert.style.fontWeight="bold"
        alert.textContent='Você resgatou 80% de desconto!'
        vpt.textContent='Produto escolhido para o desconto 👇'
        vpt.style.fontWeight='bold'
        resgatar.remove();
        verprodutos.style.display='flex'
    } else if (cupom_input.value!=cupom){
        cupom_input.style.border='1px solid #ff0000'
        cupom_input.style.borderRadius='3px'
        alert.style.color='#ff0000';
        alert.textContent='Este cupom não existe ou foi expirado.'
        setTimeout(() => {
            cupom_input.style.border=''
            cupom_input.style.borderRadius=''
            alert.style.color='';
            alert.textContent=''
        }, 1700);
    }
})

verprodutos.addEventListener('click', function(){
    location.href='https://pay.sunize.com.br/IlUcoNfL';
})