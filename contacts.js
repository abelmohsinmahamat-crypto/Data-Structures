// =====================
// Classe Contact
// =====================
class Contact {
    constructor(nom, telephone) {
        this.nom = nom;
        this.telephone = telephone;
    }

    toString() {
        return `${this.nom} - ${this.telephone}`;
    }
}

// =====================
// Node pour liste doublement chaînée
// =====================
class Node {
    constructor(contact) {
        this.contact = contact;
        this.prev = null;
        this.next = null;
    }
}

// =====================
// Liste doublement chaînée
// =====================
class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    insertSorted(contact) {
        const newNode = new Node(contact);

        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }

        let current = this.head;

        while (
            current &&
            current.contact.nom.toLowerCase() < contact.nom.toLowerCase()
        ) {
            current = current.next;
        }

        // insertion début
        if (current === this.head) {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        // insertion fin
        else if (current === null) {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        // insertion milieu
        else {
            const prev = current.prev;
            prev.next = newNode;
            newNode.prev = prev;
            newNode.next = current;
            current.prev = newNode;
        }
    }

    displayForward() {
        let current = this.head;
        if (!current) return console.log("Aucun contact.");

        while (current) {
            console.log(current.contact.toString());
            current = current.next;
        }
    }

    displayBackward() {
        let current = this.tail;
        if (!current) return console.log("Aucun contact.");

        while (current) {
            console.log(current.contact.toString());
            current = current.prev;
        }
    }
}

// =====================
// Gestionnaire de contacts
// =====================
class ContactManager {
    constructor() {
        this.list = new DoublyLinkedList();
        this.hashTable = new Map();
    }

    addContact(nom, telephone) {
        if (this.hashTable.has(nom)) {
            console.log("Contact déjà existant.");
            return;
        }

        const contact = new Contact(nom, telephone);

        this.hashTable.set(nom, contact);
        this.list.insertSorted(contact);

        console.log("Contact ajouté.");
    }

    searchByName(nom) {
        if (this.hashTable.has(nom)) {
            console.log("Trouvé :", this.hashTable.get(nom).toString());
        } else {
            console.log("Contact introuvable.");
        }
    }

    // Recherche naïve sous-chaîne
    contains(text, pattern) {
        text = text.toLowerCase();
        pattern = pattern.toLowerCase();

        for (let i = 0; i <= text.length - pattern.length; i++) {
            let j = 0;
            while (j < pattern.length && text[i + j] === pattern[j]) {
                j++;
            }
            if (j === pattern.length) return true;
        }
        return false;
    }

    searchByKeyword(keyword) {
        let found = false;

        for (let contact of this.hashTable.values()) {
            if (this.contains(contact.nom, keyword)) {
                console.log(contact.toString());
                found = true;
            }
        }

        if (!found) console.log("Aucune correspondance trouvée.");
    }
}

// =====================
// MENU (Node.js)
// =====================
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const manager = new ContactManager();

function menu() {
    console.log(`
1. Ajouter un contact
2. Recherche par mot-clé
3. Recherche par nom exact
4. Afficher (ordre croissant)
5. Afficher (ordre décroissant)
6. Quitter
    `);

    rl.question("Saisir une option : ", (choice) => {

        if (choice === "1") {
            rl.question("Nom : ", (nom) => {
                rl.question("Téléphone : ", (tel) => {
                    manager.addContact(nom, tel);
                    menu();
                });
            });
        }

        else if (choice === "2") {
            rl.question("Mot-clé : ", (key) => {
                manager.searchByKeyword(key);
                menu();
            });
        }

        else if (choice === "3") {
            rl.question("Nom exact : ", (nom) => {
                manager.searchByName(nom);
                menu();
            });
        }

        else if (choice === "4") {
            manager.list.displayForward();
            menu();
        }

        else if (choice === "5") {
            manager.list.displayBackward();
            menu();
        }

        else if (choice === "6") {
            console.log("Au revoir !");
            rl.close();
        }

        else {
            console.log("Option invalide.");
            menu();
        }
    });
}

menu();