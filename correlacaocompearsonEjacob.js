// Dados de entrada (mesmo número de valores em x e y)
var x = [4231, 5434, 7116, 4343, 4267, 3564, 4049, 6200, 6054, 5932, 5322, 7887];
var y = [4431, 5034, 7906, 4943, 4257, 3761, 3051, 5811, 6303, 6100, 5358, 7358];

// Função para calcular média
function media(valores) {
    var soma = 0;
    for (var i = 0; i < valores.length; i++) {
        soma += valores[i];
    }
    return soma / valores.length;
}

// Função para calcular o desvio padrão
function desvioPadrao(valores, media) {
    var somaQuadrados = 0;
    for (var i = 0; i < valores.length; i++) {
        somaQuadrados += Math.pow(valores[i] - media, 2);
    }
    return Math.sqrt(somaQuadrados / (valores.length - 1));
}

// Função para calcular o coeficiente de correlação de Pearson
function correlacaoPearson(x, y) {
    var mediaX = media(x);
    var mediaY = media(y);
    
    var numerador = 0;
    var denominadorX = 0;
    var denominadorY = 0;

    for (var i = 0; i < x.length; i++) {
        numerador += (x[i] - mediaX) * (y[i] - mediaY);
        denominadorX += Math.pow(x[i] - mediaX, 2);
        denominadorY += Math.pow(y[i] - mediaY, 2);
    }

    return numerador / Math.sqrt(denominadorX * denominadorY);
}

// Função principal para a regressão linear
function regressaoLinear(x, y) {
    var n = x.length;

    var mediaX = media(x);
    var mediaY = media(y);

    var numerador = 0;
    var denominador = 0;

    // Cálculo do coeficiente angular (a)
    for (var i = 0; i < n; i++) {
        numerador += (x[i] - mediaX) * (y[i] - mediaY);
        denominador += (x[i] - mediaX) * (x[i] - mediaX);
    }

    var a = numerador / denominador;
// Cálculo do coeficiente linear (b)
    var b = mediaY - a * mediaX;

    // Agora calculamos o R²
    var ssTotal = 0;
    var ssResidual = 0;

    for (var i = 0; i < n; i++) {
        var yPrevisto = a * x[i] + b;

        ssTotal += Math.pow(y[i] - mediaY, 2);
        ssResidual += Math.pow(y[i] - yPrevisto, 2);
    }

    var r2 = 1 - (ssResidual / ssTotal);

    return {
        a: a,
        b: b,
        r2: r2
    };
}

// Função para aplicar a escala de Cohen ao coeficiente de Pearson
function escalaCohen(corr) {
    if (Math.abs(corr) < 0.3) {
        return 'Fraca';
    } else if (Math.abs(corr) < 0.5) {
        return 'Moderada';
    } else {
        return 'Forte';
    }
}

// Executando
var resultado = regressaoLinear(x, y);
var correlacao = correlacaoPearson(x, y);
var cohen = escalaCohen(correlacao);

// Exibindo resultados
console.log("Equação da reta: y = " + resultado.a.toFixed(2) + "x + " + resultado.b.toFixed(2));
console.log("R² = " + resultado.r2.toFixed(4));
console.log("Coeficiente de Pearson: " + correlacao.toFixed(4));
console.log("Escala de Cohen para a correlação: " + cohen);