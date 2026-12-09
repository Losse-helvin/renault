//Déclaration des variables
//var champadresse = 'address_line_1';
//var champcp = 'post_code';
//var champville = 'city';
//var champautoadresse = 'complete_adresse';
//var champiris = 'code_iris';
//
//
//
//$(document).ready(function () {
//    tape_adresse($('input[type=text][name=' + champadresse + ']'));
//    $('select[name=' + champville + ']').change(function () {
//        if ($(this).val() == '') {
//            $('input[type=text][name=' + champadresse + ']').val('').attr('disabled', 'disabled');
//            $('input[type=text][name=' + champadresse + ']').attr('placeholder', 'Saisissez d\'abord votre ville');
//        } else {
//            $('input[type=text][name=' + champadresse + ']').removeAttr('disabled');
//            $('input[type=text][name=' + champadresse + ']').attr('placeholder', 'Saisissez votre adresse');
//        }
//    });
//});

/*
 * Tape une adresse
 */
function tape_adresse(elem) {
    elem.focus(function () {
        var adresse = $(this).val();
        var nb_carac = adresse.length;
        var cp = $('input[type=text][name=' + champcp + ']').val();

        if (nb_carac > 5) {
            data_ajax = {adresse: adresse, action: 'geo', postcode: cp};
            geoAjax(data_ajax, traiteGeo, elem);
        }
        elem.on('keyup', function (e) {
            var touche = e.keyCode;
            //Si on va vers le base
            if (touche == 40) {
                //Si il y a des choix d'adresse on focus
                if ($('.auto_complete .select_adresse li').length > 0) {
                    $('.auto_complete .select_adresse li:first-child a').trigger('focus').parent('li').addClass('hover');
                    selectAdresse($('.auto_complete .select_adresse li'));
                }
            } else {
                var adresse = elem.val();
                var nb_carac = adresse.length;
                if (nb_carac > 5) {
                    data_ajax = {adresse: adresse, action: 'geo', postcode: cp};
                    geoAjax(data_ajax, traiteGeo, elem);
                } else {
                    elem.siblings('.auto_complete').empty().slideUp(100);
                }
            }
        });
    });
}
/*
 * Ajax de récupération d'adresse
 */

var checkajax = true;
function geoAjax(data_ajax, fonction_fin, elem) {
    if (checkajax) {
        $.ajax({
            type: "POST",
            url: '/ajax/geo',
            data: data_ajax,
            dataType: 'json',
            success: function (data) {
                fonction_fin(data, elem);
            },
            beforeSend: function () {
                checkajax = false;
            },
            complete: function () {
                checkajax = true;
            }
        });
    }
}


/*
 * Traitement des données reçues de géocodage
 */
function traiteGeo(data, elem) {
    valid_adresse = 'nok';

    $('input[type=hidden][name=' + champiris + ']').val('');
    if ((data.retour) && (data.retour = 'ok') && (data.adresse != undefined)) {
        var content = '<ul class="select_adresse">';
        var adresse = data.adresse;

        for (key in adresse) {
            content += '<li><a href="#" data-ville="' + adresse[key].ville + '" data-adresse="' + adresse[key].adresse + '" data-cp="' + adresse[key].code_postal + '" data-iris="' + adresse[key].iris + '">' + adresse[key].adresse + '</a></li>';
        }
        content += '</ul>';
        elem.siblings('.auto_complete').empty().append(content).slideDown(100);
        $('ul.select_adresse li a').click(function () {
            var val_adresse = $(this).text();
            var ville = $(this).attr('data-ville');
            var adresse = $(this).attr('data-adresse');
            var cp = $(this).attr('data-cp');
            var iris = $(this).attr('data-iris');

            elem.val(val_adresse);

            $('input[type=hidden][name=' + champiris + ']').val(iris);

            $(this).parents('ul.select_adresse').remove();
            elem.siblings('.auto_complete').slideUp(100);

            valid_adresse = 'ok';
            return false;
        });
    } else {
        elem.siblings('.auto_complete').empty().slideUp(100);
        valid_adresse = 'nok';
    }
}

/*
 * Fonction de déplacement au clavier dans la liste des adresses
 */
function selectAdresse(elem) {
    var total_elem = elem.parent('ul').children('li').length;
    var new_pos = 0;
    elem.each(function () {
        $(this).on('keyup', function (e) {
            elem.removeClass('hover');
            var touche = e.keyCode;
            var elem_pos = $(this).index();
            //Si on va vers le bas
            if (touche == 40) {
                if (elem_pos == (total_elem - 1)) {
                    new_pos = 0;
                } else {
                    new_pos = elem_pos + 1;
                }
            } else if (touche == 38) {
                if (elem_pos == 0) {
                    new_pos = total_elem - 1;
                } else {
                    new_pos = elem_pos - 1;
                }
            }
            elem.eq(new_pos).addClass('hover').children('a').focus();
        });
    });
}


//On écrase la fonction existante


function chargement_ville(champ) {
    $('input[type=text][name=' + champadresse + ']').val('').attr('disabled', 'disabled');
    $('input[type=text][name=' + champadresse + ']').attr('placeholder', 'Saisissez d\'abord votre ville');
    var cp = "cp=" + champ;
    if (champ.length > 3) {
        $.ajax({
            type: "POST",
            url: "/ajax/villes",
            data: cp,
            dataType: 'json',
            success: function (data) {
                if (data['statut'] == "ok") {
                    $('#ville').children('option').remove();
                    $('#ville').append('<option value="">Sélectionnez une ville</option>');
                    for (var key in data['city']) {
                        $('#ville').append('<option value="' + data['city'][key] + '">' + data['city'][key] + '</option>');
                    }

                } else if (data['statut'] == "unique") {
//                    $('#ville').html('<option value="' + data['city'][0] + '">' + data['city'][0] + '</option>');
                    $('#ville').children('option').remove();
                    $('#ville').append('<option value="">Sélectionnez une ville</option>');
//                    for (var key in data['city']) {
                    $('#ville').append('<option value="' + data['city'][0] + '">' + data['city'][0] + '</option>');
//                    }
                    //On active l'adresse
                    $('input[type=text][name=' + champadresse + ']').removeAttr('disabled');
                    $('input[type=text][name=' + champadresse + ']').attr('placeholder', 'Saisissez votre adresse');
                } else if (data['statut'] == "vide") {
                    $('#ville').html('<option value="">Code postal invalide</option>');
                }
                //On refresh le selecteur
                if (typeof ($.fn.selectpicker) != 'undefined') {
                    $('#ville').selectpicker('refresh');
                }
            }
        });
    } else {
        $('#ville').html('<option value="">Entrez d\'abord votre code postal</option>');
    }
}