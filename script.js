// Function 1: Perform engineering calculations for a simply supported beam (UDL)
function calculateBeam() {
    // 1. Access HTML input elements using document.getElementById() and parse to float
    const length = parseFloat(document.getElementById("beamLength").value);
    const load = parseFloat(document.getElementById("udlLoad").value);
    const modulusMPa = parseFloat(document.getElementById("elasticModulus").value);
    const inertiaCm4 = parseFloat(document.getElementById("momentInertia").value);

    // 2. Validate that all inputs are positive numbers
    if (isNaN(length) || isNaN(load) || isNaN(modulusMPa) || isNaN(inertiaCm4) || 
        length <= 0 || load <= 0 || modulusMPa <= 0 || inertiaCm4 <= 0) {
        window.alert("Invalid Input: Please enter positive numerical values for all fields.");
        return;
    }

    // 3. Unit conversions for consistent SI calculations (kN and m)
    // 1 MPa = 1,000 kN/m^2 | 1 cm^4 = 1e-8 m^4
    const modulusKPa = modulusMPa * 1000;
    const inertiaM4 = inertiaCm4 * 1e-8;

    // 4. Perform structural engineering calculations using arithmetic operators
    // Maximum Shear Force: V_max = (w * L) / 2  [in kN]
    const maxShear = (load * length) / 2;

    // Maximum Bending Moment: M_max = (w * L^2) / 8  [in kN·m]
    const maxMoment = (load * (length ** 2)) / 8;

    // Maximum Deflection: delta_max = (5 * w * L^4) / (384 * E * I)  [converted from m to mm]
    const maxDeflectionMeters = (5 * load * (length ** 4)) / (384 * modulusKPa * inertiaM4);
    const maxDeflectionMm = maxDeflectionMeters * 1000;

    // 5. Display the calculated results with appropriate units using innerHTML
    const resultContainer = document.getElementById("resultBox");
    resultContainer.innerHTML = `
        <h4>Calculated Structural Results:</h4>
        <div class="result-grid">
            <div class="result-item">
                <span>Max Shear Force (V<sub>max</sub>)</span>
                <strong>${maxShear.toFixed(2)} kN</strong>
            </div>
            <div class="result-item">
                <span>Max Bending Moment (M<sub>max</sub>)</span>
                <strong>${maxMoment.toFixed(2)} kN·m</strong>
            </div>
            <div class="result-item">
                <span>Max Deflection (δ<sub>max</sub>)</span>
                <strong>${maxDeflectionMm.toFixed(2)} mm</strong>
            </div>
        </div>
    `;

    // 6. Notify the user via window.alert()
    window.alert("Calculation Complete! Structural analysis results are now displayed.");
}

// Function 2: Reset all input fields and restore default output display
function resetFields() {
    document.getElementById("beamLength").value = "";
    document.getElementById("udlLoad").value = "";
    document.getElementById("elasticModulus").value = "200000";
    document.getElementById("momentInertia").value = "";

    document.getElementById("resultBox").innerHTML = 
        '<p class="placeholder-text">Inputs cleared. Enter new values to calculate.</p>';

    window.alert("All input fields have been reset.");
}
