$(document).ready(function () {
    // CTA de la page : remonte au formulaire
    $(".btnrdv").click(function () {
        $("html, body").animate({ scrollTop: $(".formulaire").offset().top - 20 }, 500);
    });

    function isValidEmail(email) {
        return /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email);
    }
    function isValidTelephone(phone) {
        return /^0[6-7]\d{8}$/.test(phone);
    }

    // Étape 1 (maquette) : civilité, modèle, nom, prénom
    // Étape 2 : e-mail, téléphone, raison sociale, code postal, Siret
    var etape1 = ['civilite', 'modele', 'nom', 'prenom'];
    var etape2 = ['email', 'telephone', 'raison_sociale', 'code_postal', 'siret'];

    function group(name) {
        return $("[name=" + name + "]").closest('.form-group');
    }

    function etape1Ok() {
        var nom = $.trim($("[name=nom]").val()), prenom = $.trim($("[name=prenom]").val());
        return $("[name=civilite]").val() !== '' && $("[name=modele]").val() !== ''
            && nom.length >= 3 && prenom.length >= 3;
    }
    function etape2Ok() {
        var cp = $("[name=code_postal]").val(), siret = $.trim($("[name=siret]").val());
        return isValidEmail($("[name=email]").val()) && isValidTelephone($("[name=telephone]").val())
            && $.trim($("[name=raison_sociale]").val()) !== '' && /^\d{5}$/.test(cp)
            && /^\d{14}$/.test(siret);
    }

    function afficher(etape) {
        $.each(etape1, function (i, n) { group(n).toggle(etape === 1); });
        $.each(etape2, function (i, n) { group(n).toggle(etape === 2); });
        $("#suivant").toggle(etape === 1);
        $("#submit, #retour").toggle(etape === 2);
        $("#suivant").prop('disabled', !etape1Ok());
        $("#submit").prop('disabled', !etape2Ok());
    }

    $(".formulaire").on('input change', 'input, select', function () {
        $("#suivant").prop('disabled', !etape1Ok());
        $("#submit").prop('disabled', !etape2Ok());
    });
    $("#suivant").click(function () { if (etape1Ok()) afficher(2); });
    $("#retour").click(function () { afficher(1); });

    // Retour serveur avec erreurs sur l'étape 2 : on y reste
    afficher(etape1Ok() && $(".formulaire .erreur").length ? 2 : 1);
});
