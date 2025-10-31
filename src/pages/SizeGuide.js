import React from 'react';

const SizeGuide = () => {
  const clothingSizes = {
    australia: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    us: ['00', '0', '2', '4', '6', '8', '10'],
    uk: ['4', '6', '8', '10', '12', '14', '16'],
    eu: ['32', '34', '36', '38', '40', '42', '44']
  };

  const shoeSizes = {
    australia: ['5', '6', '7', '8', '9', '10', '11'],
    us: ['6', '7', '8', '9', '10', '11', '12'],
    uk: ['4', '5', '6', '7', '8', '9', '10'],
    eu: ['37', '38', '39', '40', '41', '42', '43']
  };

  const measurements = [
    { size: 'XS', bust: '81-86cm', waist: '61-66cm', hips: '86-91cm' },
    { size: 'S', bust: '86-91cm', waist: '66-71cm', hips: '91-96cm' },
    { size: 'M', bust: '91-96cm', waist: '71-76cm', hips: '96-101cm' },
    { size: 'L', bust: '96-101cm', waist: '76-81cm', hips: '101-106cm' },
    { size: 'XL', bust: '101-106cm', waist: '81-86cm', hips: '106-111cm' }
  ];

  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Size Guide</h1>
          <p>Find your perfect fit with our comprehensive size charts</p>
        </div>

        <div className="size-guide-content">
          {/* How to Measure */}
          <div className="measurement-section">
            <h2>How to Measure</h2>
            <div className="measurement-steps">
              <div className="measurement-step">
                <h4>Bust/Chest</h4>
                <p>Measure around the fullest part of your bust/chest, keeping the tape horizontal</p>
              </div>
              <div className="measurement-step">
                <h4>Waist</h4>
                <p>Measure around the narrowest part of your waist (usually just above the belly button)</p>
              </div>
              <div className="measurement-step">
                <h4>Hips</h4>
                <p>Measure around the fullest part of your hips, about 20cm below your waist</p>
              </div>
            </div>
          </div>

          {/* Clothing Size Chart */}
          <div className="size-chart-section">
            <h2>Women's Clothing Size Chart</h2>
            <div className="size-chart">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>AU Size</th>
                    <th>US Size</th>
                    <th>UK Size</th>
                    <th>EU Size</th>
                    <th>Bust</th>
                    <th>Waist</th>
                    <th>Hips</th>
                  </tr>
                </thead>
                <tbody>
                  {measurements.map((row, index) => (
                    <tr key={index}>
                      <td>{clothingSizes.australia[index]}</td>
                      <td>{clothingSizes.us[index]}</td>
                      <td>{clothingSizes.uk[index]}</td>
                      <td>{clothingSizes.eu[index]}</td>
                      <td>{row.bust}</td>
                      <td>{row.waist}</td>
                      <td>{row.hips}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Shoe Size Chart */}
          <div className="size-chart-section">
            <h2>Shoe Size Conversion</h2>
            <div className="size-chart">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>AU Size</th>
                    <th>US Size</th>
                    <th>UK Size</th>
                    <th>EU Size</th>
                  </tr>
                </thead>
                <tbody>
                  {shoeSizes.australia.map((size, index) => (
                    <tr key={index}>
                      <td>{size}</td>
                      <td>{shoeSizes.us[index]}</td>
                      <td>{shoeSizes.uk[index]}</td>
                      <td>{shoeSizes.eu[index]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fit Tips */}
          <div className="fit-tips-section">
            <h2>Fit Tips</h2>
            <div className="fit-tips">
              <div className="fit-tip">
                <h4>👕 Clothing</h4>
                <p>Our clothing typically runs true to size. If you're between sizes, we recommend sizing up for a more comfortable fit.</p>
              </div>
              <div className="fit-tip">
                <h4>👟 Footwear</h4>
                <p>Australian sizes are the same as UK sizes. Our sheepskin boots may feel snug at first but will stretch to fit perfectly.</p>
              </div>
              <div className="fit-tip">
                <h4>📏 Custom Items</h4>
                <p>For custom-made items, please provide your exact measurements and we'll ensure a perfect fit.</p>
              </div>
            </div>
          </div>

          {/* Still Unsure */}
          <div className="size-help">
            <h3>Still Unsure About Your Size?</h3>
            <p>Contact our support team with your measurements and we'll help you choose the right size.</p>
            <button className="btn-primary">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuide;