

$(function () {

    var $lastClicked;

    function onTarefaDeleteClick() {
        console.log($(this)
            .parent('.tarefa-item')
            .hide('slow', function () {
                $(this).remove();
            }));
    }


    function addTarefa(text) {
        var $tarefa = $("<div />")
            .addClass("tarefa-item")
            .append($("<div />")
                .addClass("tarefa-texto")
                .text(text))
            .append($("<div />")
                .addClass("tarefa-delete"))
            .append($("<div />")
                .addClass("clear"));

        $("#tarefa-lista").append($tarefa);

        $tarefa.click(onTarefaItemClick);

        $(".tarefa-delete").click(onTarefaDeleteClick);
    }

    function onTarefaKeydown(event) {
        if (event.which === 13) {
            addTarefa($("#tarefa").val());
            $("#tarefa").val("");
        }
    }

    function savePendingEdition($tarefa) {
        var text = $tarefa.children('.tarefa-edit').val();
        $tarefa.empty();
        $tarefa.append("<div class='tarefa-texto'>" + text + "</div>")
            .append("<div class='tarefa-delete'></div>")
            .append("<div class='clear'></div>");

        $(".tarefa-delete").click(onTarefaDeleteClick);

        $tarefa.click(onTarefaItemClick);
    }

    function onTarefaEditKeydown(event) {
        if (event.which === 13) {
            savePendingEdition($lastClicked);
            $lastClicked = undefined;
        }
    }

    function onTarefaItemClick() {

        if (!$(this).is($lastClicked)) {
            if ($lastClicked !== undefined) {
                savePendingEdition($lastClicked);
            }
            $lastClicked = $(this);

            var text = $lastClicked.children('.tarefa-texto').text();
            var html = "<input type='text' " +
                "class='tarefa-edit' value='" +
                text + "'>";

            $lastClicked.html(html);

            $(".tarefa-edit").keydown(onTarefaEditKeydown);
        }
    }


    $(".tarefa-delete").click(onTarefaDeleteClick);

    $(".tarefa-item").click(onTarefaItemClick);

    $("#tarefa").keydown(onTarefaKeydown);

});