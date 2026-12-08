// Arabic strings. Keys are the English text used in app.js; technical Unity terms stay in English.
window.AR = {
  // Header, navigation
  'SmartUI — Concept Demo': 'SmartUI — نموذج تجريبي',
  'Concept prototype — for feedback': 'نموذج تجريبي — لجمع الآراء',
  'Intro': 'مقدمة', 'Problem': 'المشكلة', 'The issue': 'الوصف', 'Try it': 'جرّبها', 'Profiles': 'Profiles',
  'Record': 'تسجيل', 'Test': 'اختبار', 'Done': 'تم',
  'Back': 'رجوع', 'Next': 'التالي', 'Start': 'ابدأ', 'Solve it with SmartUI': 'حلّها بـ SmartUI', 'Start recording': 'ابدأ التسجيل',

  // Intro and problem choice
  'Your UI breaks on every new screen.': 'الـ UI بتاعك بيبوظ مع كل شاشة جديدة.',
  'SmartUI is a Unity tool that lets you record a different layout for each kind of screen — phone, tablet, portrait, landscape — by simply moving things in the scene. No runtime code.':
    'SmartUI أداة لـ Unity بتخليك تسجّل layout مختلف لكل نوع شاشة — موبايل، تابلت، عمودي، أفقي — بمجرد إنك تحرّك العناصر في الـ scene. من غير أي كود runtime.',
  'This is an interactive prototype to collect feedback. It runs in your browser and simulates the tool; the Unity package is in development.':
    'ده نموذج تفاعلي هدفه جمع الآراء. بيشتغل في المتصفح وبيحاكي الأداة؛ الـ package الخاصة بـ Unity لسه تحت التطوير.',
  'Pick a real layout problem, see why Unity alone cannot solve it, then solve it yourself with SmartUI. Each problem takes about 3 minutes.':
    'اختار مشكلة layout حقيقية، شوف ليه Unity لوحده مش بيحلها، وبعدين حلّها بنفسك بـ SmartUI. كل مشكلة بتاخد حوالي 3 دقايق.',
  'Choose a problem to solve': 'اختار مشكلة تحلّها',
  'Pick either one, in any order.': 'اختار أي واحدة، بأي ترتيب.',
  'Solved': 'اتحلّت', 'Solve again': 'حلّها تاني', 'Solve this': 'حلّ دي',

  // Problem A
  'Action HUD': 'واجهة لعبة أكشن (HUD)',
  'Controls must sit beside the game in landscape, but below it in portrait — and stay thumb-sized on tablets.':
    'أزرار التحكم لازم تكون جنب اللعبة في الوضع الأفقي، وتحتها في الوضع العمودي — وتفضل بحجم الصباع على التابلت.',
  'Your action game supports both orientations. The HUD was designed on a landscape phone: joystick on the left, Jump and Fire on the right, the game view in between.':
    'لعبتك بتدعم الوضعين. الـ HUD اتصمم على موبايل أفقي: الـ Joystick على الشمال، والقفز والإطلاق على اليمين، ومنطقة اللعب في النص.',
  'In portrait, the controls must move below the game view — a completely different arrangement, not a resize.':
    'في الوضع العمودي، أزرار التحكم لازم تنزل تحت منطقة اللعب — ترتيب مختلف تمامًا، مش مجرد تكبير وتصغير.',
  'On a tablet, the controls must stay thumb-sized instead of growing with the screen.':
    'على التابلت، الأزرار لازم تفضل بحجم الصباع بدل ما تكبر مع الشاشة.',
  'A RectTransform has one set of anchors and offsets. Nothing in Unity changes them per orientation or device, and a Layout Group cannot change its direction either. Canvas Scaler only scales everything by one factor. To get a different arrangement you have to write a runtime script that detects the screen and moves things — or keep duplicate canvases and a script that switches them.':
    'كل RectTransform ليه مجموعة anchors و offsets واحدة بس. مفيش حاجة في Unity بتغيّرها حسب الاتجاه أو الجهاز، والـ Layout Group كمان مش بيغيّر اتجاهه. الـ Canvas Scaler بيكبّر كل حاجة بنفس النسبة وبس. عشان تعمل ترتيب مختلف لازم تكتب script وقت التشغيل يعرف الشاشة ويحرّك العناصر — أو تعمل نسخ مكررة من الـ canvas وscript يبدّل بينهم.',
  'Game View': 'منطقة اللعب', 'Health': 'الصحة', 'Pause': 'إيقاف', 'Joystick': 'Joystick', 'Fire': 'إطلاق', 'Jump': 'قفز',
  'Everything inside the safe area': 'كل حاجة جوه الـ safe area',
  'Nothing overlaps': 'مفيش تداخل',
  'Game View covers at least 40% of the screen': 'منطقة اللعب على الأقل 40% من الشاشة',
  'Controls are thumb-sized (44–140 pt)': 'أزرار التحكم بحجم الصباع (44–140 pt)',
  'Set the recording target to “Phone Portrait”.': 'اختار هدف التسجيل: “موبايل عمودي”.',
  'Press ● Record. The stage switches to a phone that uses this profile.': 'دوس ● تسجيل. الشاشة هتتحوّل لموبايل بيستخدم الـ profile ده.',
  'Rearrange: drag the Game View to the top, then put Joystick, Jump and Fire below it. Resize with the blue corner. Watch the goals for this phone turn green.':
    'رتّب من جديد: اسحب منطقة اللعب لفوق، وحط الـ Joystick والقفز والإطلاق تحتها. كبّر وصغّر من الركن الأزرق. تابع الأهداف للموبايل ده وهي بتخضر.',
  'Press ■ Stop, then Save.': 'دوس ■ إيقاف، وبعدين حفظ.',
  'Check the matrix: every device green means solved. Tip: the small phone uses the same profile — positions are fractions of the screen but control sizes are fixed, so leave some space between the controls. If it fails, record again and spread them out.':
    'راجع الجدول: كل الأجهزة خضرا يعني اتحلّت. نصيحة: الموبايل الصغير بيستخدم نفس الـ profile — الأماكن نسبة من الشاشة لكن أحجام الأزرار ثابتة، فسيب مسافة بينها. لو فشل، سجّل تاني وباعد بينها.',

  // Problem B
  'Shop screen': 'شاشة المتجر',
  'The details panel is a bottom sheet on portrait phones, a right sidebar on landscape phones, and a left sidebar on tablets.':
    'لوحة التفاصيل تكون bottom sheet على الموبايل العمودي، وشريط جانبي يمين على الموبايل الأفقي، وشريط جانبي شمال على التابلت.',
  'Your shop was designed on a portrait phone: the item list on top, the details panel as a bottom sheet with the Buy button inside it.':
    'المتجر اتصمم على موبايل عمودي: قائمة المنتجات فوق، ولوحة التفاصيل bottom sheet تحتها وجواها زرار الشراء.',
  'On a landscape phone, the details must become a sidebar on the right, next to the thumb.':
    'على الموبايل الأفقي، التفاصيل لازم تبقى شريط جانبي على اليمين، قريب من الصباع.',
  'On a tablet, the designer wants the details on the left, next to the character preview, and the list on the right.':
    'على التابلت، المصمم عايز التفاصيل على الشمال جنب معاينة الشخصية، والقائمة على اليمين.',
  'Each RectTransform has one set of anchors. The details panel cannot be anchored to the bottom on one device, the right edge on another and the left edge on a third. Even in landscape alone, “right on phones, left on tablets” needs a script that detects the device and moves the panel. Canvas Scaler only changes the scale.':
    'كل RectTransform ليه مجموعة anchors واحدة. لوحة التفاصيل مينفعش تتثبّت تحت في جهاز، وعلى الحافة اليمين في جهاز تاني، وعلى الشمال في جهاز تالت. حتى في الوضع الأفقي لوحده، “يمين على الموبايل وشمال على التابلت” محتاج script يعرف الجهاز ويحرّك اللوحة. الـ Canvas Scaler بيغيّر الحجم بس.',
  'Header': 'العنوان', 'Coins': 'العملات', 'Item List': 'قائمة المنتجات', 'Details': 'التفاصيل', 'Buy': 'شراء',
  'Nothing overlaps (Buy sits on Details, Coins on the Header)': 'مفيش تداخل (زرار الشراء فوق التفاصيل، والعملات فوق العنوان)',
  'List ≥ 30% and Details ≥ 20% of the screen': 'القائمة ≥ 30% والتفاصيل ≥ 20% من الشاشة',
  'Details where the designer wants them (below / right / left)': 'التفاصيل في المكان اللي المصمم عايزه (تحت / يمين / شمال)',
  'Buy button stays inside the Details panel': 'زرار الشراء يفضل جوه لوحة التفاصيل',
  'Set the recording target to “Phone Landscape”.': 'اختار هدف التسجيل: “موبايل أفقي”.',
  'Press ● Record.': 'دوس ● تسجيل.',
  'Put the List on the left and the Details panel on the right (resize with the blue corner). Move the Header and Coins so they fit. The Buy button follows the Details panel by itself — it is “Relative to Details”.':
    'حط القائمة على الشمال ولوحة التفاصيل على اليمين (كبّر وصغّر من الركن الأزرق). حرّك العنوان والعملات عشان يظبطوا. زرار الشراء بيمشي مع لوحة التفاصيل لوحده — لأنه “بالنسبة لـ التفاصيل”.',
  'Now set the target to “Tablet”, press Record, and put the Details on the left and the List on the right.':
    'دلوقتي اختار الهدف “تابلت”، ودوس تسجيل، وحط التفاصيل على الشمال والقائمة على اليمين.',
  'Stop and Save, then check the matrix: every device green means solved.': 'اعمل إيقاف وحفظ، وبعدين راجع الجدول: كل الأجهزة خضرا يعني اتحلّت.',

  // Problem page and Unity tools
  'Why Unity alone cannot do it': 'ليه Unity لوحده مش بيعرف يعملها',
  'Next, try it yourself with Unity’s own tools: anchors and the Canvas Scaler.': 'دلوقتي جرّب بنفسك بأدوات Unity نفسها: الـ anchors والـ Canvas Scaler.',
  'Your task': 'المطلوب منك',
  'Switch devices and try any anchors and Canvas Scaler settings. Can you make every device green?': 'غيّر الأجهزة وجرّب أي anchors وأي إعدادات للـ Canvas Scaler. تقدر تخلي كل الأجهزة خضرا؟',
  'Every combination fails on at least one device: one set of anchors cannot place an element differently per device, and scaling cannot move things. In Unity this needs custom runtime code.':
    'أي تركيبة بتفشل على جهاز واحد على الأقل: مجموعة anchors واحدة مش بتقدر تحط العنصر في مكان مختلف لكل جهاز، والتكبير مش بيحرّك العناصر. في Unity ده محتاج كود runtime مخصوص.',
  'Visit every device to continue': 'جرّب كل الأجهزة عشان تكمل',
  'Mode': 'الوضع',
  'Reference resolution {w}×{h}. Sizes are in points, so Constant Pixel and Constant Physical behave the same here.':
    'الـ Reference resolution هي {w}×{h}. الأحجام هنا بالـ points، فـ Constant Pixel و Constant Physical بيتصرفوا زي بعض.',
  'Anchors': 'Anchors',
  'Unity: anchors + Canvas Scaler': 'Unity: anchors + Canvas Scaler',
  'Top-left': 'فوق شمال', 'Top': 'فوق', 'Top-right': 'فوق يمين', 'Left': 'شمال', 'Center': 'النص', 'Right': 'يمين',
  'Bottom-left': 'تحت شمال', 'Bottom': 'تحت', 'Bottom-right': 'تحت يمين', 'Stretch top': 'Stretch فوق', 'Stretch bottom': 'Stretch تحت',
  'Stretch left': 'Stretch شمال', 'Stretch right': 'Stretch يمين', 'Stretch all': 'Stretch كامل',

  // Devices, goals, profiles
  'Phone · Landscape': 'موبايل · أفقي', 'Phone · Portrait': 'موبايل · عمودي', 'Small phone · Portrait': 'موبايل صغير · عمودي', 'Tablet · Landscape': 'تابلت · أفقي',
  'Device': 'الجهاز', 'Goals on every device': 'الأهداف على كل جهاز',
  'Phone Landscape': 'موبايل أفقي', 'Phone Portrait': 'موبايل عمودي', 'Tablet': 'تابلت',
  'Any': 'أي اتجاه', 'Portrait': 'عمودي', 'Landscape': 'أفقي', 'any orientation': 'أي اتجاه',
  'exactly {w}×{h}, {o}': 'بالظبط {w}×{h}، {o}', 'aspect {a}, {o}': 'نسبة {a}، {o}',
  '{a}–{b} × {c}–{d}, {o}': '{a}–{b} × {c}–{d}، {o}', 'aspect {a}–{b}, {o}': 'نسبة {a}–{b}، {o}',
  'Matched “{p}”: {c}.': 'اتطابق مع “{p}”: {c}.',
  'Also matched: {list} — less specific.': 'اتطابق كمان: {list} — بس أقل تحديدًا.',
  'No profile matches this screen, so the Default layout is used.': 'مفيش profile مطابق للشاشة دي، فالـ Default layout هو اللي بيتطبق.',
  'What you see': 'اللي قدامك',
  'Nothing is recorded yet, so every profile still shows the Default layout. Profiles only decide which layout applies to which screen.':
    'لسه مفيش حاجة متسجلة، فكل profile لسه بيعرض الـ Default layout. الـ profiles بس بتحدد أنهي layout يتطبق على أنهي شاشة.',
  'Why this layout?': 'ليه الـ layout ده؟',
  'When several profiles match, the most specific wins: exact resolution, exact aspect, resolution range, aspect range — then the narrower range, then a specific orientation over Any.':
    'لو أكتر من profile اتطابقوا، الأكثر تحديدًا بيكسب: resolution بالظبط، ثم نسبة بالظبط، ثم نطاق resolution، ثم نطاق نسبة — بعدها النطاق الأضيق، وبعدها الاتجاه المحدد قبل “أي اتجاه”.',
  'Profiles (shared by the whole project)': 'Profiles (مشتركة للمشروع كله)',
  'Add profile': 'إضافة profile', 'Reset to defaults': 'رجوع للافتراضي', 'New profile': 'Profile جديد',
  'on': 'مفعّل', 'Delete': 'حذف',
  'Exact resolution': 'Resolution بالظبط', 'Exact aspect': 'نسبة بالظبط', 'Resolution range': 'نطاق Resolution', 'Aspect range': 'نطاق نسبة',
  'This profile has recorded overrides. Delete it and its overrides?': 'الـ profile ده عليه تعديلات متسجلة. تحذفه هو وتعديلاته؟',

  // Recording
  'Default layout': 'Default layout', 'Recording': 'تسجيل', 'Guide': 'الخطوات', 'Record into': 'سجّل في',
  'Stop': 'إيقاف', 'Undo': 'تراجع', 'Redo': 'إعادة',
  'Drag to move · blue corner to resize · Ctrl+Z / Ctrl+Y': 'اسحب للتحريك · الركن الأزرق للتكبير · Ctrl+Z / Ctrl+Y',
  'Not recording: the stage shows the profile each device picks.': 'مش بتسجل: الشاشة بتعرض الـ profile اللي كل جهاز بيختاره.',
  'Log': 'السجل', 'Nothing recorded yet.': 'لسه مفيش حاجة متسجلة.',
  'Validation': 'التحقق', 'No issues.': 'مفيش مشاكل.', 'Error': 'خطأ', 'Warning': 'تحذير', 'Info': 'معلومة',
  '{a} overlaps {b}.': '{a} متداخل مع {b}.',
  '{a} is outside the safe area.': '{a} برا الـ safe area.',
  '{a} is {n} pt — not thumb-sized.': '{a} حجمه {n} pt — مش بحجم الصباع.',
  '{a} is not inside {b}.': '{a} مش جوه {b}.',
  '{a}: {prop} override equals the Default — removed on save.': '{a}: تعديل {prop} زي الـ Default بالظبط — هيتشال عند الحفظ.',
  'position': 'المكان', 'size': 'الحجم', 'width': 'العرض', 'height': 'الطول',
  'Stop recording': 'إيقاف التسجيل',
  'Keep the changes you recorded into {target}?': 'تحتفظ بالتعديلات اللي سجلتها في {target}؟',
  'Save': 'حفظ', 'Discard': 'تجاهل', 'Cancel': 'إلغاء',
  'Discarded the recording.': 'اتلغى التسجيل.',
  '{a}: removed an override equal to the Default.': '{a}: اتشال تعديل كان زي الـ Default.',
  'Saved into {target}.': 'اتحفظ في {target}.',
  '{n} redundant override(s) removed.': 'اتشال {n} تعديل ملوش لازمة.',
  '{a}: {what} recorded into {target}.': '{a}: اتسجل {what} في {target}.',

  // Inspector
  'Inspector': 'Inspector', 'Click an element on the stage.': 'اضغط على عنصر في الشاشة.',
  'overridden': 'متعدّل', 'Reset': 'رجوع', 'Width': 'العرض', 'Height': 'الطول',
  'Fixed (pt)': 'ثابت (pt)', '% of safe area': '% من الـ safe area', 'Rules for': 'القواعد في',
  'press Record to change': 'دوس تسجيل عشان تعدّل', 'Position': 'المكان', 'In the safe area': 'جوه الـ safe area',
  'Relative to {a}': 'بالنسبة لـ {a}',
  'Pivot is the centre in this prototype. Sibling order is also recorded in the real tool.': 'الـ Pivot هنا في النص. ترتيب العناصر (sibling order) بيتسجل كمان في الأداة الحقيقية.',

  // Test and done
  'Solved! Every device gets the right layout automatically — no runtime code.': 'اتحلّت! كل جهاز بياخد الـ layout الصح لوحده — من غير كود runtime.',
  'Not solved yet: some devices still fail. Go back and record more.': 'لسه متحلتش: في أجهزة لسه بتفشل. ارجع وسجّل تاني.',
  'What happened': 'إيه اللي حصل',
  'Each device picks its profile from its screen condition. A profile only stores what differs from the Default; everything else falls back to it. Sizes recorded as % stay %, fixed sizes stay fixed — so new screens keep working.':
    'كل جهاز بيختار الـ profile بتاعه حسب شرط الشاشة. الـ profile بيحفظ بس اللي مختلف عن الـ Default، والباقي بيرجع له. الأحجام اللي اتسجلت كنسبة بتفضل نسبة، والثابتة بتفضل ثابتة — فالشاشات الجديدة بتشتغل صح.',
  'Problem solved': 'المشكلة اتحلّت',
  'The package is planned for both UGUI and UI Toolkit. The layout rules are the same; only the part that writes to the scene differs (anchors and offsets in UGUI, left/top/width/height in UI Toolkit).':
    'الـ package مخططة لـ UGUI و UI Toolkit الاتنين. قواعد الـ layout واحدة؛ اللي بيختلف بس هو الجزء اللي بيكتب في الـ scene (anchors و offsets في UGUI، و left/top/width/height في UI Toolkit).',
  'What it controls': 'بتتحكم في إيه',
  'Position, size, pivot and sibling order — per profile. It never reparents, adds, removes, enables or disables elements; changing the hierarchy while recording is reverted.':
    'المكان والحجم والـ pivot والترتيب (sibling order) — لكل profile. عمرها ما بتغيّر الـ parent، ولا بتضيف أو تحذف أو تفعّل أو تقفل عناصر؛ وأي تغيير في الـ hierarchy وقت التسجيل بيترجع.',
  'Several canvases': 'أكتر من Canvas',
  'Each canvas has its own configuration; profiles are shared by the whole project.': 'كل canvas ليه configuration خاص بيه؛ والـ profiles مشتركة للمشروع كله.',
  'Prefabs': 'Prefabs',
  'Popups and other prefabs spawned at runtime get the right layout for the current screen as soon as they appear.':
    'الـ popups وأي prefabs بتظهر وقت التشغيل بتاخد الـ layout الصح للشاشة الحالية أول ما تظهر.',
  'Give feedback': 'شاركنا رأيك',

  // Feedback survey
  'Thanks for your feedback!': 'شكرًا على رأيك!',
  'How useful would SmartUI be for your projects?': 'SmartUI هتفيدك في مشاريعك قد إيه؟',
  '1 = not useful, 5 = I need this': '1 = مش مفيدة، 5 = محتاجها فعلًا',
  'What would you add or change?': 'تحب تضيف أو تغيّر إيه؟',
  'Optional': 'اختياري',
  'Planned price': 'السعر المخطط',
  'Is this price fair for what you saw?': 'السعر ده مناسب للي شفته؟',
  'Yes, fair': 'أيوه، مناسب', 'No': 'لأ',
  'Why not?': 'ليه لأ؟',
  'What price would feel right? (USD)': 'إيه السعر اللي تشوفه مناسب؟ (بالدولار)',
  'Want to know when it launches?': 'تحب نبلّغك أول ما تنزل؟',
  'Email (optional)': 'الإيميل (اختياري)',
  'Email me once when SmartUI launches. Your email is used for nothing else.': 'ابعتلي إيميل مرة واحدة لما SmartUI تنزل. الإيميل مش هيستخدم في أي حاجة تانية.',
  'Thank you!': 'شكرًا!',
  'Your feedback shapes what gets built first.': 'رأيك بيحدد إيه اللي هيتبني الأول.',
  'Close': 'إغلاق', 'Send feedback': 'إرسال الرأي', 'Update feedback': 'تحديث رأيي',
  'Edit your feedback': 'عدّل رأيك',
  'You can change your answers any time with the “Edit your feedback” button.': 'تقدر تغيّر إجاباتك في أي وقت من زرار “عدّل رأيك”.',
  'Please choose Yes or No.': 'اختار أيوه أو لأ من فضلك.',
  'Please enter a price as a number.': 'اكتب السعر كرقم من فضلك.',
  'Please enter a valid email, or leave it empty.': 'اكتب إيميل صحيح، أو سيبه فاضي.',
  'Tick the box so we may email you at launch, or leave the email empty.': 'علّم على المربع عشان نقدر نبعتلك وقت الإطلاق، أو سيب الإيميل فاضي.',
  'The feedback service is not connected yet.': 'خدمة استقبال الآراء لسه مش متوصلة.',
  'Something in the answers was not accepted. Please check them and try again.': 'في حاجة في الإجابات متقبلتش. راجعها وجرّب تاني.',
  'Could not send. Check your connection and press Send again.': 'معرفناش نبعت. اتأكد من الاتصال ودوس إرسال تاني.',
  'Solve problem {id}: {title}': 'حلّ المشكلة {id}: {title}',
  'All problems': 'كل المشاكل'
};
