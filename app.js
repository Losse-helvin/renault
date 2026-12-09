const form=document.querySelector('#lead-form');
form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const firstName=form.elements.prenom.value.trim();form.querySelector('.feedback').textContent=`Merci ${firstName}, votre demande est prête. Cette copie locale ne transmet pas encore les coordonnées au réseau Renault Trucks.`;form.reset();});
