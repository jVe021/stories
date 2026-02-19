document.querySelector('main.wrapper').addEventListener("mousemove", (debt) => {
    document.querySelector('.cursor').style.transform = `translate(${debt.x}px, ${debt.y}px)`;
})

const profile = [
    {
        dp: "https://images.unsplash.com/photo-1618375531912-867984bdfd87?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        story: "https://images.unsplash.com/photo-1535868463750-c78d9543614f?q=80&w=2076&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1617059070087-d05ea39977dd?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        story: "https://images.unsplash.com/photo-1682685797406-97f364419b4a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1618375373153-62ba0181f300?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        story: "https://images.unsplash.com/photo-1682687220777-2c60708d6889?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1617059153946-97005c8b5dbb?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        story: "https://images.unsplash.com/photo-1682687982049-b3d433368cd1?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1617059322001-a61ce9551e08?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        story: "https://plus.unsplash.com/premium_photo-1667238366148-24c135c28c6b?q=80&w=2092&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1618375767990-7e489ebbe3de?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        story: "https://images.unsplash.com/photo-1618375490199-34fa56744295?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        dp: "https://images.unsplash.com/photo-1618375767990-7e489ebbe3de?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        story: "https://images.unsplash.com/photo-1618375490199-34fa56744295?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
];
const user = {
    name: "Jhon Wink",
    dp: "https://images.unsplash.com/photo-1528054771141-c5accc473a10?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
}
let cluster = "";
profile.forEach((val, idx) => {
    cluster += `<div class="profiles">
    <img src="${val.dp}" id="${idx}" alt="">
    </div>s  
    `;
    // console.log(val);
});

document.querySelector('.hedWrap .topHead').innerHTML = cluster;
document.querySelector('.hedWrap .topHead').addEventListener('click', (dets) => {
    if (profile[dets.target.id] == undefined) {
        console.log('Empty Click!!');
    } else {
        document.querySelector('.storyWrap').style.display = "block";
        document.querySelector('.storyWrap').style.backgroundImage = `url(${profile[dets.target.id].story})`;

        let i = 0;
        let progress = setInterval(() => {
            document.querySelector('.progressBar div.bar').style.width = `${i += 10}%`
        }, 300);
        setTimeout(() => {
            document.querySelector('.storyWrap').style.display = "none";
            document.querySelector('.progressBar div.bar').style.width = `0%`;
            clearInterval(progress);
            document.querySelector('.storyWrap').style.backgroundImage = "";
            i = 0;
        }, 3000);
        document.querySelector('span.close').addEventListener('click', () => {
            document.querySelector('.storyWrap').style.display = "none";
            document.querySelector('.progressBar div.bar').style.width = `0%`;
            clearInterval(progress);
            document.querySelector('.storyWrap').style.backgroundImage = "";
            i = 0;
        });
    }
});

let likeFun = () => {
    document.querySelectorAll('.post').forEach((elm) => {
        // console.log(elm)
        elm.addEventListener("dblclick", (e) => {
            // console.log(elm.querySelector('.main span.love'));
            // console.log(elm.querySelector('.top .likes h4').innerHTML);
            let likes = elm.querySelector('.top .likes h4');
            likes.innerHTML = parseInt(likes.innerHTML) + 1;
            let val = elm.querySelector('.main span.love');
            // console.log(val);
            val.style.display = `block`;
            val.style.opacity = `1`;
            val.style.transform = `translate(-50%, -50%) scale(1.2)`;
            setTimeout(() => {
                val.style.opacity = `0`;
                val.style.transform = `translate(-50%, -50%) scale(0)`;
                val.style.display = `none`;
            }, 1500);
        })
    })
};
likeFun();




document.querySelector('.foot button').addEventListener('click', () => {
    document.querySelector('.addPost').style.display = "block";
    document.querySelector('.addPost .close').addEventListener('click', () => {
        document.querySelector('.addPost').style.display = "none";
    });
});

let addPost = () => {
    let title = ""
    let postImag = ""
    document.querySelector('#title').addEventListener('input', (v) => {
        // console.log(v.target.value)
        title = v.target.value;
    });
    document.querySelector('#image').addEventListener('input', (v) => {
        // console.log(v.target.value)
        const isValidUrl = urlString => {
            var urlPattern = new RegExp('^(https?:\\/\\/)?' + // validate protocol
                '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // validate domain name
                '((\\d{1,3}\\.){3}\\d{1,3}))' + // validate OR ip (v4) address
                '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // validate port and path
                '(\\?[;&a-z\\d%_.~+=-]*)?' + // validate query string
                '(\\#[-a-z\\d_]*)?$', 'i'); // validate fragment locator
            return !!urlPattern.test(urlString);
        }
        // console.log(isValidUrl(v.target.value));
        if (isValidUrl(v.target.value)) {
            postImag = v.target.value;
        } else {
            console.log("Not a Valid Image URL!!!");
            document.querySelector('#image').focus();
        }
    });
    document.querySelector('#postSubmit').addEventListener('click', () => {
        if (title == "") {
            console.log("Empty title!!!");
            document.querySelector('#title').focus();
        } else if (postImag == "") {
            console.log("Empty Image!!!");
            document.querySelector('#image').focus();
        }
        else {
            document.querySelector('.posts').innerHTML = document.querySelector('.posts').innerHTML + `
            <div class="post">
                <div class="top">
                    <div class="profile">
                        <div class="img">
                            <img class=""
                                src="${user.dp}"
                                alt="" srcset="">
                        </div>
                        <div class="name">
                            <h3>${user.name}</h3>
                        </div>
                    </div>
                    <div class="likes">
                        <span><i class="ri-heart-fill"></i></span>
                        <h4>${Math.floor(Math.random() * 1000)}</h4>
                    </div>
                </div>
                <div class="main">
                    <div class="title">
                        <h2>${title}</h2>
                    </div>
                    <img src="${postImag}"
                        alt="">
                    <span class="love"><i class="ri-heart-fill"></i></span>
                </div>
            </div>
        `;
            document.querySelector('#title').value = "";
            document.querySelector('#image').value = "";
            title = "";
            postImag = "";
            document.querySelector('.addPost').style.display = "none";
            likeFun();
        }
    });
};

addPost();
