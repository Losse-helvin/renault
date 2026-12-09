$(document).ready(function () {

    /***
     * SMS validation
     */
    
    if ($('.pin-verification').length > 0 && typeof ($.fn.segmentedInput) != 'undefined'){
        $(document).ready(function () {
            $('.pin-verification').segmentedInput({
                // options
                autoSubmit: true,
                fieldClasses: 'pin-number'
            });
        });
    }

    /*
     * Cookies
     */
    $('#ok-cookies').click(function () {
        $.ajax({
            type: "POST",
            url: "/ajax/accept_cookies"
        });
        $('#accept_cookies').slideUp(200);
        return false;
    });

    if ($('.pop-docs').length > 0) {
        $('.pop-docs').each(function () {
            $(this).click(function () {
                var url_doc = $(this).attr('href');
                $.fancybox.open({
                    href: url_doc,
                    type: 'iframe'
                });
                return false;
            });
        });
    }

    if (typeof ($.datepicker) != 'undefined') {
// Datepicker
        $.datepicker.regional['fr'] = {
            closeText: 'Fermer',
            prevText: '&#x3c;Préc',
            nextText: 'Suiv&#x3e;',
            currentText: 'Courant',
            monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
            monthNamesShort: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun',
                'Jui', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
            dayNames: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
            dayNamesShort: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
            dayNamesMin: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
            weekHeader: 'Sm',
            dateFormat: 'dd/mm/yy',
            firstDay: 1,
            isRTL: false,
            showMonthAfterYear: false,
            yearSuffix: ''
        };
        $.datepicker.setDefaults($.datepicker.regional['fr']);
    }
    /*---Chargement des villes grace au code postal---*/
//A la saisie
    $('#cp').keyup(function () {
        chargement_ville($(this).val());
    });
    /*---Formatage des champs numériques---*/
    $('#cp').keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            return false;
        }
    });
    $('#realisation-link').click(function () {
        if (typeof ($.fancybox) != 'undefined') {
            $.fancybox.open({
                src: '#realisation-block',
                href: '#realisation-block'
            });
        }
        return false;
    });
    $('#revenus').click(function () {
        if (typeof ($.fancybox) != 'undefined') {
            $.fancybox.open({
                href: '#recap',
                width: '40%',
                height: '55%',
                autoSize: false,
                closeClick: false
            });
        }
        return false;
    });

    $('a.show-iframe').click(function () {
        var href = $(this).attr('href');
        $.fancybox.open({
            href: href,
            type: 'iframe',
            iframe: {
                preload: false
            }
        });
        return false;
    });

    $('.submit-modal').click(function () {
        var form = $(this).parents('form');
        var isValid = true;
        form.find(':input').each(function () {
            if ($(this).val() === '')
                isValid = false;
        });
        if (isValid) {
            $(this).hide();
            show_modal({content: '<p style="font-size:22px"><i class="fa fa-spinner fa-spin"></i> Veuillez patienter !</p>'});
        }
    });
    //SElect2
    if (typeof (jQuery.fn.select2) != 'undefined') {
        $('.select2').select2({theme: 'bootstrap4'});
    }

});
//Date de naissance Limité au plus de 18 ans et -90 ans
function displayDatePickerDateNaissance(input, format) {

    today = new Date();
    moins_90 = today.getFullYear() - 99;
    moins_18 = today.getFullYear() - 18;
    input.datepicker({
        yearRange: moins_90 + ':' + moins_18,
        changeMonth: true,
        changeYear: true,
        defaultDate: -365 * 30,
        dateFormat: format
    });
}
function displayDatePickerDateMec(input) {
    today = new Date();
    moins_15 = today.getFullYear() - 15;

    input.datepicker({
        yearRange: moins_15 + ': -1',
        //maxDate: -364,
        changeMonth: true,
        changeYear: true,
        defaultDate: -1460
    });
}
function chargement_ville(champ) {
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
                    $('#ville').html('<option value="' + data['city'][0] + '">' + data['city'][0] + '</option>');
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

/*
 * Animation d'encre
 */
function animateScroll(_scroll, decal) {
    var positionE = _scroll.offset();
    if (decal != undefined) {
        _decal = decal;
    } else {
        _decal = 0;
    }
    if (positionE != undefined)
        $('html,body').animate({scrollTop: positionE.top + _decal}, 400);
}

/*
 * Function ajax global
 * data_ajax : données à envoyer
 * on_complete : fonction à appeler au success
 * elem : element à passer à la fonction complete
 */
function ajax_function(data_ajax, on_complete, elem) {
    $.ajax({
        type: "POST",
        url: '/ajax',
        data: data_ajax,
        dataType: 'json',
        success: function (data) {
            if (data.retour && on_complete != 'undefined') {
                on_complete(elem, data.retour);
            } else {
                $('#loading').hide(200);
            }
        }
    });
}


function show_modal(data, action, param_action) {
    var btn_close = data.btn_close != undefined ? '<button type="button" class="btn btn-secondary" data-dismiss="modal">Fermer</button>' : '';
    var content = data.content != undefined ? data.content : '';
    var titre = data.titre != undefined ? data.titre : '';
    var btn_action = data.btn_action != undefined ? '<button id="valid-action" type="button" class="btn btn-primary">' + data.btn_action + '</button>' : '';

    var modal = '<div class="modal fade" id="myModal" tabindex="-1" role="dialog" aria-labelledby="myModal" aria-hidden="true" data-keyboard="false" data-backdrop="static">'
            + '<div class="modal-dialog" role="document">'
            + '<div class="modal-content">'
            + '<div class="modal-header">'
            + '<h5 class="modal-title">' + titre + '</h5>'
            + '<button type="button" class="close" data-dismiss="modal" aria-label="Close">'
            + '<span aria-hidden="true">&times;</span>'
            + '</button> '
            + '</div>'
            + '<div class="modal-body">'
            + content
            + '</div>'
            + '<div class="modal-footer">'
            + btn_close
            + btn_action
            + '</div>'
            + ' </div>'
            + '</div>'
            + '</div>';

    $('body').remove('#myModal').append(modal);

    //Si il y a une action
    if (data.btn_action != undefined) {
        $('#valid-action').click(function () {
            action(param_action);
            $('#myModal').modal('hide');
            return false;
        });
    }

    $('#myModal').modal({show: true});
}

function dbclic() {
    data_json = {clic_1: 1};
    if ($('input[name=id_lead]').length > 0) {
        data_json.id_lead = $('input[name=id_lead]').val();

        $.ajax({
            type: "POST",
            url: "/ajax/update_dbclic",
            data: data_json,
            dataType: 'json',
            success: function (data) {
                if (data.retour == 'ok') {

                } else {

                }
            }
        });
    }
}