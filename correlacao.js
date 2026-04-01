// Dados de entrada (mesmo número de valores em x e y)
var x = [4231, 5434, 4106, 8343, 4267, 3561, 4049, 6200, 5854, 5234, 5322, 7887];
var y = [4431, 5034, 7906, 4943, 4257, 3761, 3051, 5111, 6603, 6100, 5358, 7358];

// Função para calcular média
function media(valores) {
    var soma = 0;
    for (var i = 0; i < valores.length; i++) {
        soma += valores[i];
    }
    return soma / valores.length;
}

// Função principal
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

// Executando
var resultado = regressaoLinear(x, y);

// Exibindo resultados
console.log("Equação da reta: y = " + resultado.a.toFixed(2) + "x + " + resultado.b.toFixed(2));
console.log("R² = " + resultado.r2.toFixed(4));