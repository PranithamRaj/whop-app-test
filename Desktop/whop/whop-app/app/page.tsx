"use client";

import { useState } from "react";

export default function Page() {
	const [display, setDisplay] = useState("0");
	const [previousValue, setPreviousValue] = useState<number | null>(null);
	const [operation, setOperation] = useState<string | null>(null);
	const [waitingForOperand, setWaitingForOperand] = useState(false);
	const [memory, setMemory] = useState<number>(0);
	const [isDegrees, setIsDegrees] = useState(true);
	const [expression, setExpression] = useState("");

	const inputDigit = (digit: string) => {
		if (waitingForOperand) {
			setDisplay(digit);
			setWaitingForOperand(false);
		} else {
			setDisplay(display === "0" ? digit : display + digit);
		}
	};

	const inputDecimal = () => {
		if (waitingForOperand) {
			setDisplay("0.");
			setWaitingForOperand(false);
		} else if (display.indexOf(".") === -1) {
			setDisplay(display + ".");
		}
	};

	const clear = () => {
		setDisplay("0");
		setPreviousValue(null);
		setOperation(null);
		setWaitingForOperand(false);
		setExpression("");
	};

	const clearEntry = () => {
		setDisplay("0");
	};

	const toggleSign = () => {
		const value = parseFloat(display);
		setDisplay(String(-value));
	};

	const performOperation = (nextOperation: string) => {
		const inputValue = parseFloat(display);

		if (previousValue === null) {
			setPreviousValue(inputValue);
			setExpression(`${inputValue} ${nextOperation}`);
		} else if (operation) {
			const currentValue = previousValue || 0;
			const newValue = calculate(currentValue, inputValue, operation);

			setDisplay(String(newValue));
			setPreviousValue(newValue);
			setExpression(`${newValue} ${nextOperation}`);
		}

		setWaitingForOperand(true);
		setOperation(nextOperation);
	};

	const calculate = (firstValue: number, secondValue: number, operation: string) => {
		switch (operation) {
			case "+":
				return firstValue + secondValue;
			case "-":
				return firstValue - secondValue;
			case "*":
				return firstValue * secondValue;
			case "/":
				return firstValue / secondValue;
			case "^":
				return Math.pow(firstValue, secondValue);
			case "mod":
				return firstValue % secondValue;
			default:
				return secondValue;
		}
	};

	const performCalculation = () => {
		const inputValue = parseFloat(display);

		if (previousValue !== null && operation) {
			const newValue = calculate(previousValue, inputValue, operation);
			setDisplay(String(newValue));
			setPreviousValue(null);
			setOperation(null);
			setWaitingForOperand(true);
			setExpression("");
		}
	};

	const toRadians = (degrees: number) => degrees * (Math.PI / 180);
	const toDegrees = (radians: number) => radians * (180 / Math.PI);

	const scientificFunction = (func: string) => {
		const value = parseFloat(display);
		let result = 0;

		switch (func) {
			case "sin":
				result = isDegrees ? Math.sin(toRadians(value)) : Math.sin(value);
				break;
			case "cos":
				result = isDegrees ? Math.cos(toRadians(value)) : Math.cos(value);
				break;
			case "tan":
				result = isDegrees ? Math.tan(toRadians(value)) : Math.tan(value);
				break;
			case "asin":
				result = isDegrees ? toDegrees(Math.asin(value)) : Math.asin(value);
				break;
			case "acos":
				result = isDegrees ? toDegrees(Math.acos(value)) : Math.acos(value);
				break;
			case "atan":
				result = isDegrees ? toDegrees(Math.atan(value)) : Math.atan(value);
				break;
			case "sinh":
				result = Math.sinh(value);
				break;
			case "cosh":
				result = Math.cosh(value);
				break;
			case "tanh":
				result = Math.tanh(value);
				break;
			case "log":
				result = Math.log10(value);
				break;
			case "ln":
				result = Math.log(value);
				break;
			case "sqrt":
				result = Math.sqrt(value);
				break;
			case "cbrt":
				result = Math.cbrt(value);
				break;
			case "square":
				result = value * value;
				break;
			case "cube":
				result = value * value * value;
				break;
			case "factorial":
				result = factorial(value);
				break;
			case "reciprocal":
				result = 1 / value;
				break;
			case "exp":
				result = Math.exp(value);
				break;
			case "abs":
				result = Math.abs(value);
				break;
			case "percent":
				result = value / 100;
				break;
		}

		setDisplay(String(result));
		setWaitingForOperand(true);
	};

	const factorial = (n: number): number => {
		if (n < 0) return NaN;
		if (n === 0 || n === 1) return 1;
		if (n > 170) return Infinity;
		let result = 1;
		for (let i = 2; i <= n; i++) {
			result *= i;
		}
		return result;
	};

	const insertConstant = (constant: string) => {
		let value = 0;
		switch (constant) {
			case "pi":
				value = Math.PI;
				break;
			case "e":
				value = Math.E;
				break;
		}
		setDisplay(String(value));
		setWaitingForOperand(true);
	};

	const memoryAdd = () => {
		setMemory(memory + parseFloat(display));
	};

	const memorySubtract = () => {
		setMemory(memory - parseFloat(display));
	};

	const memoryRecall = () => {
		setDisplay(String(memory));
		setWaitingForOperand(true);
	};

	const memoryClear = () => {
		setMemory(0);
	};

	const buttonClass = "h-12 font-semibold rounded-lg transition-all duration-150 active:scale-95 shadow-sm hover:shadow-md";
	const numberBtnClass = `${buttonClass} bg-gradient-to-b from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 text-gray-800 border border-gray-300`;
	const operatorBtnClass = `${buttonClass} bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white`;
	const scientificBtnClass = `${buttonClass} bg-gradient-to-b from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white text-sm`;
	const functionBtnClass = `${buttonClass} bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white text-sm`;
	const clearBtnClass = `${buttonClass} bg-gradient-to-b from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white`;
	const equalBtnClass = `${buttonClass} bg-gradient-to-b from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white text-xl font-bold`;

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4 sm:px-6 lg:px-8">
			<div className="max-w-4xl mx-auto">
				<div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
					<h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
						Scientific Calculator
					</h1>
					
					{/* Display */}
					<div className="mb-6 bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 shadow-inner">
						{expression && (
							<div className="text-right text-sm text-gray-400 font-mono mb-2 h-6">
								{expression}
							</div>
						)}
						<div className="text-right text-4xl font-mono text-white break-all">
							{display}
						</div>
						<div className="flex justify-between items-center mt-3 text-xs text-gray-500">
							<div className="flex items-center gap-2">
								<span className={memory !== 0 ? "text-yellow-400" : ""}>
									M: {memory !== 0 ? memory : "—"}
								</span>
							</div>
							<button
								onClick={() => setIsDegrees(!isDegrees)}
								className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 text-white text-xs"
							>
								{isDegrees ? "DEG" : "RAD"}
							</button>
						</div>
					</div>

					<div className="grid grid-cols-8 gap-2">
						{/* Memory Functions */}
						<button onClick={memoryClear} className={`${functionBtnClass}`}>MC</button>
						<button onClick={memoryRecall} className={`${functionBtnClass}`}>MR</button>
						<button onClick={memoryAdd} className={`${functionBtnClass}`}>M+</button>
						<button onClick={memorySubtract} className={`${functionBtnClass}`}>M-</button>
						<button onClick={clearEntry} className={`${clearBtnClass}`}>CE</button>
						<button onClick={clear} className={`${clearBtnClass}`}>C</button>
						<button onClick={() => scientificFunction("reciprocal")} className={`${scientificBtnClass}`}>1/x</button>
						<button onClick={() => performOperation("/")} className={`${operatorBtnClass}`}>÷</button>

						{/* Scientific Row 1 */}
						<button onClick={() => scientificFunction("sin")} className={`${scientificBtnClass}`}>sin</button>
						<button onClick={() => scientificFunction("cos")} className={`${scientificBtnClass}`}>cos</button>
						<button onClick={() => scientificFunction("tan")} className={`${scientificBtnClass}`}>tan</button>
						<button onClick={() => scientificFunction("log")} className={`${scientificBtnClass}`}>log</button>
						<button onClick={() => inputDigit("7")} className={`${numberBtnClass}`}>7</button>
						<button onClick={() => inputDigit("8")} className={`${numberBtnClass}`}>8</button>
						<button onClick={() => inputDigit("9")} className={`${numberBtnClass}`}>9</button>
						<button onClick={() => performOperation("*")} className={`${operatorBtnClass}`}>×</button>

						{/* Scientific Row 2 */}
						<button onClick={() => scientificFunction("asin")} className={`${scientificBtnClass}`}>sin⁻¹</button>
						<button onClick={() => scientificFunction("acos")} className={`${scientificBtnClass}`}>cos⁻¹</button>
						<button onClick={() => scientificFunction("atan")} className={`${scientificBtnClass}`}>tan⁻¹</button>
						<button onClick={() => scientificFunction("ln")} className={`${scientificBtnClass}`}>ln</button>
						<button onClick={() => inputDigit("4")} className={`${numberBtnClass}`}>4</button>
						<button onClick={() => inputDigit("5")} className={`${numberBtnClass}`}>5</button>
						<button onClick={() => inputDigit("6")} className={`${numberBtnClass}`}>6</button>
						<button onClick={() => performOperation("-")} className={`${operatorBtnClass}`}>−</button>

						{/* Scientific Row 3 */}
						<button onClick={() => scientificFunction("sinh")} className={`${scientificBtnClass}`}>sinh</button>
						<button onClick={() => scientificFunction("cosh")} className={`${scientificBtnClass}`}>cosh</button>
						<button onClick={() => scientificFunction("tanh")} className={`${scientificBtnClass}`}>tanh</button>
						<button onClick={() => scientificFunction("exp")} className={`${scientificBtnClass}`}>eˣ</button>
						<button onClick={() => inputDigit("1")} className={`${numberBtnClass}`}>1</button>
						<button onClick={() => inputDigit("2")} className={`${numberBtnClass}`}>2</button>
						<button onClick={() => inputDigit("3")} className={`${numberBtnClass}`}>3</button>
						<button onClick={() => performOperation("+")} className={`${operatorBtnClass}`}>+</button>

						{/* Scientific Row 4 */}
						<button onClick={() => insertConstant("pi")} className={`${scientificBtnClass}`}>π</button>
						<button onClick={() => insertConstant("e")} className={`${scientificBtnClass}`}>e</button>
						<button onClick={() => scientificFunction("square")} className={`${scientificBtnClass}`}>x²</button>
						<button onClick={() => performOperation("^")} className={`${scientificBtnClass}`}>xʸ</button>
						<button onClick={() => inputDigit("0")} className={`${numberBtnClass} col-span-2`}>0</button>
						<button onClick={inputDecimal} className={`${numberBtnClass}`}>.</button>
						<button onClick={performCalculation} className={`${equalBtnClass}`}>=</button>

						{/* Scientific Row 5 */}
						<button onClick={() => scientificFunction("sqrt")} className={`${scientificBtnClass}`}>√x</button>
						<button onClick={() => scientificFunction("cbrt")} className={`${scientificBtnClass}`}>∛x</button>
						<button onClick={() => scientificFunction("cube")} className={`${scientificBtnClass}`}>x³</button>
						<button onClick={() => scientificFunction("factorial")} className={`${scientificBtnClass}`}>n!</button>
						<button onClick={() => performOperation("mod")} className={`${scientificBtnClass}`}>mod</button>
						<button onClick={toggleSign} className={`${numberBtnClass}`}>±</button>
						<button onClick={() => scientificFunction("abs")} className={`${scientificBtnClass}`}>|x|</button>
						<button onClick={() => scientificFunction("percent")} className={`${operatorBtnClass}`}>%</button>
					</div>

					<div className="mt-6 text-center text-gray-400 text-sm">
						<p>Full-featured scientific calculator with trigonometric, logarithmic, and advanced functions</p>
					</div>
				</div>
			</div>
		</div>
	);
}
