function printPattern(n){
    let startFrom = 1;

    for(let row = 1; row <= n; row++){
        let line = "";

        let cur = startFrom;

        while(cur < startFrom + row){
            line += cur + " ";
            cur++;
        }

        startFrom = cur;
        console.log(line)
    }
}

printPattern(5)