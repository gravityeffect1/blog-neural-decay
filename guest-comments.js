// Enable guest comments by replacing these public configuration values after deploying the Worker.
// Never put the Turnstile secret in this file.
window.neuralDecayComments = {
    endpoint: 'https://neural-decay-comments.saramihaela2005.workers.dev',
    siteKey: '0x4AAAAAAGYjpZwnNjHUGCUQ'
};
window.mountGuestComments = function(root, post) {
    const config = window.neuralDecayComments;
    if (!config.endpoint || !config.siteKey) return false;
    root.replaceChildren();
    const make = (tag, text, parent) => {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (parent) parent.appendChild(node);
        return node;
    };
    make('h2','Discussion',root);
    make('p','Leave a comment without an account. Comments are public after moderation; use a nickname if you prefer.',root);
    const list = make('div','',root);
    const status = make('p','Loading comments…',root);
    status.setAttribute('role','status');
    const form = make('form','',root);
    form.className = 'guest-comment-form';
    const nameLabel = make('label','Name or nickname',form);
    const name = make('input','',nameLabel);
    name.required = true; name.maxLength = 60; name.autocomplete = 'nickname';
    const bodyLabel = make('label','Comment',form);
    const body = make('textarea','',bodyLabel);
    body.required = true; body.maxLength = 2000; body.rows = 5;
    const captcha = make('div','',form);
    const submit = make('button','Submit comment',form);
    submit.type = 'submit'; submit.className = 'back-button'; submit.disabled = true;
    const message = make('p','',form); message.setAttribute('role','status');
    let widgetId; let token = '';
    const endpoint = config.endpoint.replace(/\/$/,'') + '/comments';
    async function read() {
        try {
            const response = await fetch(endpoint+'?post='+encodeURIComponent(post.id),{cache:'no-store'});
            if(!response.ok) throw Error();
            const data=await response.json();
            if(!Array.isArray(data.comments)) throw Error();
            list.replaceChildren();
            for(const item of data.comments){
                const entry=make('article','',list); entry.className='guest-comment';
                make('strong',item.author,entry);
                const date=new Date(item.created_at);
                if(!isNaN(date)) make('small',date.toLocaleDateString(),entry);
                make('p',item.body,entry);
            }
            status.textContent=data.comments.length?'':'No comments yet. Be the first.';
        }catch{status.textContent='Comments could not be loaded.';}
    }
    function renderCaptcha(){
        if(!root.isConnected) return;
        try {
            widgetId=window.turnstile.render(captcha,{
                sitekey:config.siteKey,action:'comment',
                callback:value=>{token=value;submit.disabled=false;},
                'expired-callback':()=>{token='';submit.disabled=true;},
                'error-callback':()=>{token='';submit.disabled=true;message.textContent='Verification unavailable. Please reload.';}
            });
        }catch{message.textContent='Verification unavailable. Please reload.';}
    }
    // A single shared promise prevents duplicate external script loads on article navigation.
    if(!window.neuralDecayTurnstile){
        window.neuralDecayTurnstile = window.turnstile ? Promise.resolve() : new Promise((resolve,reject)=>{
            const script=document.createElement('script');
            script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
            script.async=true;
            script.onload=()=>window.turnstile.ready(resolve);
            script.onerror=reject;
            document.head.appendChild(script);
        });
    }
    window.neuralDecayTurnstile.then(renderCaptcha).catch(()=>{message.textContent='Verification could not load.';});
    form.addEventListener('submit',async event=>{
        event.preventDefault();
        if(!token || submit.disabled) return;
        submit.disabled=true;
        const submittedToken=token;
        token='';
        message.textContent='Submitting…';
        try{
            const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({post:post.id,author:name.value,body:body.value,token:submittedToken})});
            const data=await response.json();
            if(!response.ok) throw Error(data.error||'Unable to submit.');
            body.value='';
            message.textContent='Thank you! Your comment is awaiting moderation.';
        }catch(error){message.textContent=error.message||'Unable to submit. Try again.';}
        finally{if(widgetId!==undefined) window.turnstile.reset(widgetId);}
    });
    read();
    return true;
};
