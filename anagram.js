function anagram(str, st) {
    let str1 = str.split("").sort().join("");
    let str2 = st.split("").sort().join("");

    if (str1 === str2)
    {
        console.log("It is an anagram");
    } else 
    {
        console.log("It is not an anagram");
    }
}
    console.log(anagram("thanu","thanu"));
    


