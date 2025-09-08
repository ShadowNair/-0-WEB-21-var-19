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
        return "Вы должны ввести значения в массив"
    }
    if (!Array.isArray(strings)){
        return "Это не массив"
    }
    if (strings.find(item => typeof item !== 'string')){
        return "Массив должен состоять только из строк"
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
