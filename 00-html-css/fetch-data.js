const container = document.querySelector('.jobs-listings')

fetch("./data.json") /*es asincrono */
    .then((response) =>{
        return response.json()
    })
    .then((jobs)=>{
        jobs.forEach(job =>{
            const article = document.createElement('article')
            article.className = 'job-listing-card'
            article.dataset.modalidad = job.data.modalidad
            article.dataset.nivel = job.data.nivel
            article.dataset.technology = job.data.technology

            article.innerHTML = `<div>
                <h3 class="job-title">${job.titulo}</h3>
                <small class="job-company">${job.empresa}</small>
                <p class="job-location">${job.ubicacion}</p>
                <p class="job-description">${job.descripcion}</p>
            </div>
            <button class="button-apply-job">Aplicar</button>`

            container.appendChild(article)
        })
          
    })