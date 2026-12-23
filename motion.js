if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const nodes=document.querySelectorAll('.heading,.features > *, .showcase > *, .diary > *');
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}},{threshold:0.08});
 document.documentElement.classList.add('reveal-ready');
 nodes.forEach(node=>{node.classList.add('reveal');observer.observe(node)});
}
