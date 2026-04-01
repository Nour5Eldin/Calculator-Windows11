// أول حاجة بنجيب العناصر
const input = document.getElementById('calculatorNumber'); // 
const calculScreen = document.getElementById('calculatorCalculScreen');

// الحالات اللي بتحدد رقم أول، رقم ثاني، العملية، والنتيجة
let previousNumber = 0; // اول رقم  قيمه تساوي صفر 
let isWaiting = false; // بتقول إذا كان مستني لرقم ثاني بعد ما اختار عملية
let operatorType = ''; // بتخزن نوع العملية اللي اختارها المستخدم
let onResult = false; // بتقول إذا كانت النتيجة ظهرت، عشان لو ضغطت رقم جديد يبدأ رقم جديد بدل ما يضيفه للرقم الحالي
let firstNumberEntered = false; // بتقول إذا كان الرقم الأول تم إدخاله، عشان نعرف إذا نبدأ رقم جديد بعد العملية أو نضيف للرقم الحالي

// بترجع كل حاجة لصفر
function clearAll(){
    input.value = 0;
    calculScreen.innerHTML = '&emsp;';
}
// اول حاجة بيتأكد ان الرقم بيقبل  علامة عشرية واحدة فقط  / بعدين هو بي
function addNumber(number){
    if(number === '.' && input.value.includes('.')) return; // يقبل (.) واحدة
    if((isWaiting && firstNumberEntered) || onResult || (input.value.startsWith('0') && number !== '.' && !input.value.includes('.'))){ // لو مستني لرقم ثاني بعد العملية، أو النتيجة ظهرت، أو الرقم الحالي هو 0 (مش نقطة) ويضغط رقم جديد， يبدأ رقم جديد
        input.value = number; 
        onResult = false;
        firstNumberEntered = false;
    }else input.value += number; // 
}

function operation(operator, e){
    // بتخزن الرقم الأول وتعرضه على الشاشة مع العملية اللي اختارها
    operatorType = operator;
    previousNumber = Number(input.value);
    calculScreen.innerText = `${previousNumber}${e.innerText}`;
    input.value = '';
    isWaiting = true;
    firstNumberEntered = true;
}

function opInverse(){
    // يعكس الرقم الحالي، لو في رقم يعكسه，من موجب الي سالب  لو مفيش يسيبه زي ما هو
     input.value = input.value.length !== 0 ? -input.value : 0;
        
}

function delLastNumber(){
    // يمسح آخر رقم، لو في رقم واحد يمسحه كله، لو مفيش يسيبه زي ما هو
    input.value = input.value.length === 1 ? 0 : input.value.substring(0, input.value.length - 1);
}

function operationInstant(operator){
    const currentNumber = Number(input.value);
    // بتنفذ العملية مباشرة على الرقم الحالي، زي النسبة المئوية، لو العملية مش معروفة بيطلع رسالة خطأ
    switch(operator){
        case '%':
            input.value = currentNumber / 100;
            break;
        case 'pi':
            input.value = Math.PI;
            break;
        case '1/x':
            input.value = 1 / currentNumber;
            break;
        case 'x2':
            input.value = currentNumber**2;
            break;
        case '2/x':
            input.value = Math.sqrt(currentNumber);
            break;
        default:
            alert('AN ERROR OCCUR!');
            break;
    }
}

function opEqual(){
    if(!isWaiting) return; // لو مش مستني لرقم ثاني، ما يعملش حاجة

    onResult = true; // تقول إن النتيجة ظهرت، عشان لو ضغطت رقم جديد يبدأ رقم جديد بدل ما يضيفه للرقم الحالي

    // بتجيب الرقم الثاني وتنفذ العملية بين الرقم الأول والرقم الثاني، لو العملية مش معروفة بيطلع رسالة خطأ
    const lastNumber = Number(input.value);
    let answer = 0; 

    calculScreen.innerHTML += `${lastNumber}&equals;`; // بتكمل عرض العملية والرقم الثاني واليساوي في شاشة العمليات

    switch(operatorType){
        case '%':
            break;
        case '/':
            answer = previousNumber / lastNumber;
            break;
        case 'x':
            answer = previousNumber * lastNumber;
            break;
        case '-':
            answer = previousNumber - lastNumber;
            break;
        case '+':
            answer = previousNumber + lastNumber;
            break;
        default:
            alert('AN ERROR OCCUR!');
            break;
    }

    input.value = answer;
    isWaiting = false;
    onResult = true;
}
