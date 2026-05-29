const btnPortal = document.getElementById("btn-portal");
const loader = document.getElementById("loader");
const areaResultado = document.getElementById("resultado-api");
const areaResultados = document.getElementById("resultados-api");

btnPortal.addEventListener("click", async () => {

    areaResultado.innerHTML = "";
    loader.classList.remove("hidden");

    

    try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/1`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultado.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }

      try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/7`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultado.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }

      try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/4`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultado.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }

      try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/2`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultado.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }
/////////////////////////////////////////////

    try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/2`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultados.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }

     try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/4`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultados.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }

        try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/7`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultados.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }

     try{ 
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/1`);

        const dados = await resposta.json();

        loader.classList.add(`hidden`);

        areaResultados.innerHTML += `
        <div class="char-card">
            <img src="${dados.image}" alt="${dados.name}"> 
            <div class="char-info">
                <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                <p class="text-sm text-slate-300">Espécie: ${dados.especies}</p>
            </div>
        </div>
       ` ;
    } catch (erro) {

        loader.classList.add('hidden');
        areaResultado.innerHTML = `<p class="text-red-500">Erro no portal, tente novament! </p>`;
    }
});