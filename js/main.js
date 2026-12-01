function createElemWithText(elemType = "p", string = "", className = "") {
    const myElem = document.createElement(elemType);
    myElem.textContent = string;
    if(className) myElem.classList.add(className);
    return myElem;
}




const createSelectOptions = (users) => {
    if (!users) {
        return undefined;
    }
    
    const options = users.map(user => {
        const option = document.createElement("option");

        option.value = user.id;
        option.textContent = user.name;

        return option;
    });
    
    return options;
    
};

const users = fetch ("https://jsonplaceholder.typicode.com/users")
    .then(response => {
        return response.json();
    })
    .then(data => {
        const options = createSelectOptions(data);
        return options;
    });
    


function toggleCommentSection(postId) {
    const section = document.querySelector(`section[data-post-id="${postId}"]`);
    if (!postId) {
        return undefined;
    }

    if (!section) {
        return null;
    }

    if(section) {
        section.classList.toggle('hide');
    }
    return section;

}



function toggleCommentButton(postId) {
    const button = document.querySelector(`button[data-post-id="${postId}"]`);

    if (!postId) {
        return undefined;
    }

    if (!button) {
        return null;
    }
   
    button.textContent = button.textContent === "Show Comments" ? "Hide Comments" : "Show Comments";
    return button;
}



const parentElement = document.getElementById("parentElement");
function deleteChildElements(parentElement) {
    
    if(!(parentElement instanceof HTMLElement)) {
        return undefined;
    }

    let child = parentElement.lastElementChild;
    while (child) {
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }

    return parentElement;
}

function addButtonListeners() {
    const main = document.querySelector("main");
    const buttons = main.querySelectorAll("button");

    if(!buttons.length) {
        return "";
    }

    buttons.forEach(button => {
        const postId =button.dataset.postId;

        if(postId) {
            button.addEventListener("click", function (e) {
                toggleComments(e, postId);
            }, false);
        }
       
        
    });

    return buttons;
    
}

function removeButtonListeners() {
    const main = document.querySelector("main");
    const buttons = main.querySelectorAll("button");

    if(!buttons.length) {
        return buttons;
    }

    buttons.forEach(button => {
        const postId =button.dataset.postId;

        if(postId) {
            button.removeEventListener("click", toggleComments, false);
        }
       
        
    });


    return buttons;
    
}

function createComments (comments) {
    if(!comments) {
        return undefined;
    }
    const fragment = document.createDocumentFragment();
        for (let i = 0; i < comments.length; i++) {
            const article = document.createElement("article");
            const h3 = createElemWithText("h3", comments[i].name);
            const p = createElemWithText("p", comments[i].body);
            const p2 = createElemWithText("p", `From: ${comments[i].email}`);
            article.append(h3, p, p2);
            fragment.append(article);
        }
    
    
        return fragment;
    
}   

function populateSelectMenu (users) {
    if(!users) {
        return undefined;
    }

    const selectMenu = document.getElementById("selectMenu");

    const options = createSelectOptions(users);

    
    for (let i = 0; i < options.length; i++) {
        selectMenu.appendChild(options[i]);
    }

    return selectMenu;

}

async function getUsers() {

    try {
                  
        const response = await fetch ("https://jsonplaceholder.typicode.com/users");
        const jsonUserData = await response.json();
        return  jsonUserData;
        
    } catch (error) {
        console.error(error);
    }
   
   
}

async function getUserPosts(userId) {
    if (!userId) {
        return undefined;
    }


    try {
                  
        const response = await fetch (`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const jsonUserData = await response.json();
        return  jsonUserData;
        
    } catch (error) {
        console.error(error);
    }
   
   
}

async function getUser(userId) {
    if(!userId) {
        return undefined;
    }

   
    try {
                  
        const response = await fetch (`https://jsonplaceholder.typicode.com/users/${userId}`);
        const jsonUserData = await response.json();
        return  jsonUserData;
        
    } catch (error) {
        console.error(error);
    }
   
   
}

async function getPostComments(postId) {
    if(!postId) {
        return undefined;
    }

    try {
                  
        const response = await fetch (`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        const jsonUserData = await response.json();
        return  jsonUserData;
        
    } catch (error) {
        console.error(error);
    }
   
   
}

async function displayComments(postId) {
    if(!postId) {
        return undefined;
    }

    
    const section = document.createElement("section");
    section.dataset.postId = postId;
    section.classList.add("comments","hide");

    const comments = await getPostComments(postId);
    const fragment = createComments(comments);

    section.append(fragment);

    return section;
}

async function createPosts(posts) {
    if(!posts) {
        return undefined;
    }

    const fragment = document.createDocumentFragment();
        for (let i =0; i < posts.length; i++) {
            const article = document.createElement("article");
            const h2 = createElemWithText("h2", posts[i].title);
            const p = createElemWithText("p", posts[i].body);
            const p2 = createElemWithText("p",`Post ID: ${posts[i].id}`);
            const author = await getUser(posts[i].userId);
            const p3 = createElemWithText("p",`Author: ${author.name} with ${author.company.name}`);
            const p4 = createElemWithText("p", author.company.catchPhrase)

            const button = document.createElement("button");
            button.textContent = "Show Comments";
            button.dataset.postId = posts[i].id;

            const section = await displayComments(posts[i].id);
            article.append(h2, p, p2, p3, p4, button, section);
            
            fragment.append(article);
        }

        
        return fragment;
}


async function displayPosts(posts) {
  
    const main = document.querySelector("main");
    const element = posts ? await createPosts(posts) : createElemWithText("p", "Select an Employee to display their posts.", "default-text");

    main.append(element);

    return element;
}


function toggleComments(event, postId) {
    if(!event || !postId) {
        return undefined;
    }
    event.target.listener = true;
    
    const section = toggleCommentSection(postId);
    const button = toggleCommentButton(postId);

    return [section, button];
    
}

async function refreshPosts(posts) {
    if(!posts) {
        return undefined;
    }

    const removeButtons = removeButtonListeners();
    const main = deleteChildElements(document.querySelector("main"));

    const fragment = await displayPosts(posts);
    
    const addButtons = addButtonListeners();

    return [removeButtons, main, fragment, addButtons];
}

async function selectMenuChangeEventHandler(event) {
   if(!event || !event.target) {
        return undefined;
   }
    const selectMenu = event.target;
    selectMenu.disabled = true;
    const userId = Number(selectMenu.value) || 1;
    const posts = await getUserPosts(userId);
    const refreshPostsArray = await refreshPosts(posts);
   
    selectMenu.disabled = false;
    
   return [userId, posts, refreshPostsArray];
    
}


async function initPage() {
    const users = await getUsers();
    
    const select = populateSelectMenu(users);
 
    return [users, select];
    
}



async function initApp() {
    const [users, select] = await initPage();
    const selectMenu = document.querySelector("#selectMenu");
    selectMenu.addEventListener("change", selectMenuChangeEventHandler);
}

document.addEventListener("DOMContentLoaded", initApp);

    