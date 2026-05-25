// injectButton()
// -----------------------------
// Injects custom AI button into Gmail compose toolbar

function injectButton(){

    // Prevent duplicate buttons
    const existingButton = document.querySelector('.ai-reply-button');
    if(existingButton) existingButton.remove();

    // Find Gmail compose toolbar
    const toolbar = findComposeToolbar();

    // Stop if toolbar not found
    if(!toolbar){
        console.log("Toolbar not found");
        return;
    }

    // Create AI button
    const button = createAiButton();

    // Custom class for tracking
    button.classList.add('ai-reply-button');

    // Click event handler
    button.addEventListener('click' , async () => {
        //now connecting backend logic here
        try {
            button.innerHTML = 'Generating..';
            button.disabled = true;

            const emailContent = getEmailContent();

            const response = await fetch('http://localhost:8080/api/email/generate' , {
                method: 'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({
                    emailContent:emailContent,
                    tone: "Professional"
                })
            })
            console.log(response);

            if(!response.ok){
                throw new Error('API Request Failed');
            }

            const generatedReply = await response.text();

            //findin compose box and inserting the response there
            const composeBox =
                    document.querySelector('[role="textbox"][contenteditable="true"]')
                    ||
                    document.querySelector('.Am.aiL.aO9.Al.editable');

            if(composeBox){
                composeBox.focus();
                document.execCommand('insertText' , false , generatedReply);
            } else{
                console.error('ComposeBox was not found');
            }
        } catch (error) {
            console.error(error);
            alert('Failed to generate the reply');
        }
        finally{
            button.innerHTML = 'AI Reply';
            button.disabled = false;
        }
    });

    // Insert button at first position
    toolbar.insertBefore(button , toolbar.firstChild);
}

// createAiButton()
// -----------------------------
// Creates Gmail styled AI button dynamically

function createAiButton(){

    // Create new DOM element
    const button = document.createElement('div');

    // Gmail internal styling classes
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3';

    // Inline styling
    button.style.marginRight = '8px';

    // Visible button text
    button.innerHTML = 'AI Reply';

    // Accessibility role
    button.setAttribute('role' , 'button');

    // Tooltip on hover
    button.setAttribute('data-tooltip' , 'Generate Ai reply');

    return button;
}

// findComposeToolbar()
// -----------------------------
// Finds Gmail compose toolbar using multiple selectors

function findComposeToolbar(){

    // Possible Gmail toolbar selectors
    const selectors = ['.btC' , '.aDh' , '[role="toolbar"]','.gU.Up'];

    for (const selector of selectors) {

        // Search DOM
        const toolbar = document.querySelector(selector);

        // Return first found toolbar
        if(toolbar){
            return toolbar;
        }
    }

    // No toolbar found
    return null;
}

function getEmailContent(){

    // Possible Gmail toolbar selectors
    const selectors = ['.h7' , '.aiL' , '[role="presentation"]','gmail_quote'];

    for (const selector of selectors) {

        // Search DOM
        const content = document.querySelector(selector);

        // Return first found toolbar
        if(content){
            return content.innerText.trim();
        }
    }

    // No toolbar found
    return '';
}

// MutationObserver
// Watches live DOM changes automatically

const observer = new MutationObserver((mutations) => {

    // mutations = all detected DOM changes
    for(const mutation of mutations){

        // addedNodes = newly inserted DOM elements
        // Array.from converts NodeList -> Array
        const addedNodes = Array.from(mutation.addedNodes);

        // .some() returns true if ANY node matches condition
        const hasComposeElements = addedNodes.some(node =>

            // Ignore text/comments
            // Keep only actual HTML elements
            node.nodeType === Node.ELEMENT_NODE &&

            // matches() checks CSS selectors
            // Gmail compose popup selectors
            (node.matches('.aDh , .btC , [role="dialog"]') || node.querySelector('.aDh , .btC , [role="dialog"]'))
        );

        //if compose element foudn in the dom
        if(hasComposeElements){
            console.log("Compose window detected");
            setTimeout(injectButton , 500);
        }
    }
});

observer.observe(document.body ,{
    childList:true,
    subtree:true
})


// Full Mental Flow
// -----------------------------

// Gmail DOM changes
// ↓
// MutationObserver detects change
// ↓
// Check if compose popup appeared
// ↓
// Find compose toolbar
// ↓
// Create AI button
// ↓
// Inject button into toolbar