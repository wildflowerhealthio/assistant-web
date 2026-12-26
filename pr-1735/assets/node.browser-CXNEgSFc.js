
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="f01d9135-6f01-5cf0-a91e-68a8b6ab93a9")}catch(e){}}();
function e(e){let t=e=>{throw Error(`${e} requires Node.js or a Node-compatible runtime`)};return new Proxy(function(){},{get:(n,r)=>typeof r==`symbol`?void 0:t(`${e}.${r}`),apply:()=>t(e),construct:()=>t(e)})}var t=e(`TrustedPath`),n=e(`readSecretFile`),r=e(`readConfigFile`),i=e(`readUncheckedFile`),a=e(`writeSecretFile`);export{t as TrustedPath,r as readConfigFile,n as readSecretFile,i as readUncheckedFile,a as writeSecretFile};
//# sourceMappingURL=node.browser-CXNEgSFc.js.map
//# debugId=f01d9135-6f01-5cf0-a91e-68a8b6ab93a9
