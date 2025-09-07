const counters = document.querySelectorAll('.counter')

counters.forEach((counter) => {
    counter.innerText='0'

    const updateCounter = ()=> {
        const target = Number(counter.getAttribute('data-target'))

        const c = +counter.innerText  //! başına + koyduğpğumuz için
                                      //! string olan text değeri
                                      //!  Number a dönüşmüştür

        const increment = target/300

        if(c<target) { 
            counter.innerText = `${Math.ceil(c+increment)}`
            setTimeout(updateCounter,2)

        }
        else{
            Counter.innerText=target
        }

    }

    updateCounter()
})