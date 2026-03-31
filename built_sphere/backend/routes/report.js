router.post('/:week/:dept/:section', async (req, res) => {
  try {
    let report = await Report.findOne({
      weekDuration: req.params.week,
      department: req.params.dept
    });

    if (!report) {
      report = new Report({
        weekDuration: req.params.week,
        department: req.params.dept
      });
    }

    const section = req.params.section;

    // ✅ safe push
    report.sections[section].push(req.body);

    await report.save();
    res.json(report);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});