const filter = document.querySelector('#filter-location')
const buscador = document.querySelector('#empleos-search-input')
const experienceFilter = document.querySelector('#filter-experience-level')
const technologyFilter = document.querySelector('#filter-technology')

filter.addEventListener('change', function(){
    const jobs = document.querySelectorAll('.job-listing-card')
    const selectedValue = filter.value


    
    jobs.forEach(job =>{
        const modalidad = job.dataset.modalidad
        const technology = job.getAttribute('data-technology')

        const isShown = selectedValue === '' || selectedValue === modalidad

        job.classList.toggle('is-hidden', !isShown)
    })
})

buscador.addEventListener('input', function(e){
    e.preventDefault()
    const jobs = document.querySelectorAll('.job-listing-card')
    const searchValue = buscador.value.toLowerCase()

    jobs.forEach(job => {
        const title = job.querySelector('.job-title').textContent.toLowerCase()
        const company = job.querySelector('.job-company').textContent.toLowerCase()
        const location = job.querySelector('.job-location').textContent.toLowerCase()

        const isShown = title.includes(searchValue) || company.includes(searchValue) || location.includes(searchValue)

        job.classList.toggle('is-hidden', !isShown)
    })
})

experienceFilter.addEventListener('change', function(){
    const jobs = document.querySelectorAll('.job-listing-card')
    const selectedValue = experienceFilter.value

    
    jobs.forEach(job =>{
        const nivel = job.dataset.nivel
        const technology = job.getAttribute('data-technology')

        const isShown = selectedValue === '' || selectedValue === nivel

        job.classList.toggle('is-hidden', !isShown)
    })
})

technologyFilter.addEventListener('change', function(){
    const jobs = document.querySelectorAll('.job-listing-card')
    const selectedValue = technologyFilter.value

    
    jobs.forEach(job =>{
        const nivel = job.dataset.nivel
        const technology = job.getAttribute('data-technology')

        const isShown = selectedValue === '' || selectedValue === technology

        job.classList.toggle('is-hidden', !isShown)
    })
})