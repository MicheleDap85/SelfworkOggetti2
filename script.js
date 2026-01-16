let agenda = {
    'contatti' : [
        {nome: 'Mario', telefono: '3385729463'},
        {nome: 'Luigi', telefono: '3391234567'},
        {nome: 'Peach', telefono: '3379876543'},
        {nome: 'Toad', telefono: '3365647382'}
    ],
    'mostraContatti': function() {
        this.contatti.forEach(function(contatto) {
            console.log('Nome: ' + contatto.nome + ', Telefono: ' + contatto.telefono);
        })
    },
    'mostraContatto': function(indice) {
        let contatto = this.contatti[indice];
        console.log('Nome: ' + contatto.nome + ', Telefono: ' + contatto.telefono);
    },
    'aggiungiContatto': function(nome, telefono) {
        this.contatti.push({nome: nome, telefono: telefono});
    },
    'rimuoviContatto': function(indice) {
        this.contatti.splice(indice, 1);
    },
    'modificaContatto': function(indice, nome, telefono) {
        this.contatti[indice] = {nome: nome, telefono: telefono};
    }
}