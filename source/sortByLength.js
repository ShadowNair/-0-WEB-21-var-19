'use strict';

/**
 * Функция, сортирующая строки по длине(если равны, то по алфавитному порядку)
 * @param {Array<String>} strings - массив строк
 * 
 * @example
 * // returns ["h", "cat", "hello"]
 * sortByLength(["hello", "h", "cat"]);
 * 
 * @returns {Array<String>}
 */
const sortByLength = (strings) =>{
    if (strings.length == 0){
        throw new TypeError("Массив пустой.")
    }
    if (!Array.isArray(strings)){
        throw new TypeError("Это не массив")
    }
    if (strings.find(item => typeof item !== 'string')){
        throw new TypeError("В массиве не только строки")
    }
    return strings.sort((a, b) => {
        if (a.length - b.length != 0){
            return a.length - b.length
        }
        if (a < b){
            return -1
        }
    });
}
