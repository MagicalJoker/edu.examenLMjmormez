var saldo = document.getElementById ("saldo").value
saldo = 100;
saldo = parseFloat (saldo)


function test() {
	
	alert (saldo)
}

function addMoney() {
	saldo = parseFloat (saldo)
	
	
	var sumaSaldo = prompt ("Escriba la cantidad de dinero a añadir")
	sumaSaldo = parseFloat (sumaSaldo)
	if (sumaSaldo.isNaN || saldo.isNan) {
			alert("Introduce unicamente valores numericos")
			stop;
		}else {
			
		
		saldo = parseFloat (saldo)
				
		saldo = sumaSaldo + saldo
		document.getElementById ("saldo").innerHTML = saldo
			
		}
	
	

	
}


function drawMoney() {
	saldo = parseFloat (saldo)
	
	
	var restaSaldo = prompt ("Escriba la cantidad de dinero a retirar")
	restaSaldo = parseFloat (restaSaldo)
	
	if (saldo <= 0 || restaSaldo > saldo) {
			alert("No tienes dinero para retirar")
			stop;
		} else if (restaSaldo.isNaN || saldo.isNan) {
			alert("Introduce unicamente valores numericos")
			saldo = saldo -restaSaldo
			document.getElementById ("saldo").innerHTML = saldo
		}
				
	
		
		
	}
	
	
	
	
	

