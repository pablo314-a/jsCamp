class DevJobsAvatar extends HTMLElement{
    constructor(){
        super()
        this.attachShadow({mode: 'open'}) //dom paralelo
    }


    createUrl(service, username){
      return `https://unavatar.io/${service}/${username}}`
    }

    render(){

      const service = this.getAttribute('service') ?? 'github'
      const username = this.getAttribute('username') ?? 'github'
      const size = this.getAttribute('size') ?? '100'  

      const url = this.createUrl(service, username)

        this.shadowRoot.innerHTML =`

        <style>
          .avatar{
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
          }
        </style>

        <img 
          src="${url}"
          alt="DevJobs Avatar"
          class="avatar"
          style="width: ${size}px; height: ${size}px; border-radius: 50%;"
          
        >   
        `
    }

    connectedCallback(){
        this.render()
    }
}

customElements.define('devjobs-avatar', DevJobsAvatar)