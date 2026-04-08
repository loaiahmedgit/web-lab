document.addEventListener("DOMContentLoaded", async function () {

    let list = JSON.parse(localStorage.getItem("poke")) || [];

    function save() {
        localStorage.setItem("poke", JSON.stringify(list));
    }

    function ids(n) {

        let s = new Set();

        while (s.size < n) {

            let r = Math.floor(Math.random() * 1010) + 1;

            if (!list.find(p => p.id === r))
                s.add(r);

        }

        return [...s];

    }

    async function add(n) {
        let random = ids(n);
        const promises = random.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(res => res.ok ? res.json() : null));
        const results = await Promise.all(promises);
        results.filter(data => data).forEach(data => {
            list.push({
                id: data.id,
                name: data.name,
                front: data.sprites.front_default,
                back: data.sprites.back_default,
                types: data.types.map(t => t.type.name),
                abilities: data.abilities.map(a => a.ability.name),
                expanded: false,
                favorite: false
            });
        });
        save();
        render();
    }

    function render() {
        const grid = document.querySelector("#pokemon-grid");
        let html = "";
        list.forEach(p => {
            grid.innerHTML += `
            <div class="card ${p.expanded ? "expanded" : ""} ${p.favorite ? "favorite" : ""}">
                <img src="${p.front || ""}" alt="${p.name}">
                <img src="${p.back || ""}" alt="${p.name} back">
                <h3>${p.name}</h3>
                <p>${p.types.join(", ")}</p>
                ${p.expanded ? `<p>${p.abilities.join(", ")}</p>` : ""}
                <button onclick="expand(${p.id})">${p.expanded ? "Hide" : "Expand"}</button>
                <button onclick="fav(${p.id})">Favorite</button>
                <button onclick="removeP(${p.id})">Remove</button>
            </div>
            `;
        });
    }

    window.expand = function (id) {

        list = list.map(p =>
            p.id === id ? { ...p, expanded: !p.expanded } : p
        );

        save();
        render();

    }

    window.fav = function (id) {

        list = list.map(p =>
            p.id === id ? { ...p, favorite: !p.favorite } : p
        );

        save();
        render();

    }

    window.removeP = function (id) {

        list = list.filter(p => p.id !== id);

        save();
        render();

    }

    document.querySelector("#more-btn").onclick = () => add(3);

    document.querySelector("#reset-btn").onclick = () => {
        list = [];
        save();
        render();
    };

    if (list.length === 0)
        await add(6);
    else
        render();

});

